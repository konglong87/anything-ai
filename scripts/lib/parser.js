/**
 * Markdown文件解析器
 * 解析frontmatter和内容
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { execFileSync } = require('child_process');

// 目录是否被 .gitignore 忽略。本地草稿/产物目录（如 pipeline/、generated-images/）
// 不是文档站内容，应与 CI 的干净检出保持一致：跳过，不参与 frontmatter/索引扫描。
// 结果缓存，避免对同一目录重复 fork git。
const _ignoreCache = new Map();
function isGitIgnored(dir) {
  const rel = path.relative(process.cwd(), dir);
  if (!rel || rel.startsWith('..')) return false;
  if (_ignoreCache.has(rel)) return _ignoreCache.get(rel);
  let ignored = false;
  try {
    // check-ignore 对忽略路径退出码 0，未忽略为 1；非 git 环境抛错按未忽略处理
    execFileSync('git', ['check-ignore', '-q', rel], { stdio: 'ignore' });
    ignored = true;
  } catch (e) {
    ignored = false;
  }
  _ignoreCache.set(rel, ignored);
  return ignored;
}

/**
 * 解析单个Markdown文件
 * @param {string} filePath - 文件路径
 * @returns {Object} 解析结果
 */
function parseMarkdownFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const { data, content: body } = matter(content);

  return {
    path: filePath,
    frontmatter: data,
    body: body,
    relativePath: path.relative(process.cwd(), filePath)
  };
}

/**
 * 递归扫描目录下的所有Markdown文件
 * @param {string} dir - 目录路径
 * @param {Array} fileList - 文件列表（递归使用）
 * @returns {Array} Markdown文件列表
 */
function scanMarkdownFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);

    // 使用 lstatSync 而不是 statSync，这样可以检测符号链接
    const stat = fs.lstatSync(filePath);

    // 跳过符号链接
    if (stat.isSymbolicLink()) {
      return;
    }

    if (stat.isDirectory()) {
      // 跳过隐藏目录、node_modules，以及被 .gitignore 忽略的目录
      if (!file.startsWith('.') && file !== 'node_modules' && !isGitIgnored(filePath)) {
        scanMarkdownFiles(filePath, fileList);
      }
    } else if (file.endsWith('.md')) {
      fileList.push(filePath);
    }
  });

  return fileList;
}

/**
 * 解析所有Markdown文件
 * @param {string} rootDir - 根目录
 * @returns {Array} 所有解析结果
 */
function parseAllMarkdown(rootDir = process.cwd()) {
  const files = scanMarkdownFiles(rootDir);
  return files.map(parseMarkdownFile);
}

module.exports = {
  parseMarkdownFile,
  scanMarkdownFiles,
  parseAllMarkdown
};