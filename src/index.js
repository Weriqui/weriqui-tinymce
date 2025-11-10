/**
 * TinyMCE Wrapper Library
 * Simple wrapper for TinyMCE editor integration
 */

import tinymce from 'tinymce';

// Import TinyMCE theme and plugins as needed
import 'tinymce/themes/silver';
import 'tinymce/icons/default';

// Import plugins
import 'tinymce/plugins/advlist';
import 'tinymce/plugins/autolink';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/link';
import 'tinymce/plugins/image';
import 'tinymce/plugins/charmap';
import 'tinymce/plugins/preview';
import 'tinymce/plugins/anchor';
import 'tinymce/plugins/searchreplace';
import 'tinymce/plugins/visualblocks';
import 'tinymce/plugins/code';
import 'tinymce/plugins/fullscreen';
import 'tinymce/plugins/insertdatetime';
import 'tinymce/plugins/media';
import 'tinymce/plugins/table';
import 'tinymce/plugins/help';
import 'tinymce/plugins/wordcount';

/**
 * Initialize TinyMCE with default configuration
 * @param {Object} config - TinyMCE configuration options
 * @returns {Promise} Promise that resolves when editor is initialized
 */
export function initTinyMCE(config = {}) {
  const defaultConfig = {
    plugins: [
      'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
      'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
      'insertdatetime', 'media', 'table', 'help', 'wordcount'
    ],
    toolbar: 'undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help',
    ...config
  };

  return tinymce.init(defaultConfig);
}

/**
 * Get TinyMCE instance
 * @param {string} id - Editor ID
 * @returns {Object} TinyMCE editor instance
 */
export function getEditor(id) {
  return tinymce.get(id);
}

/**
 * Remove TinyMCE instance
 * @param {string} id - Editor ID
 */
export function removeEditor(id) {
  const editor = tinymce.get(id);
  if (editor) {
    editor.remove();
  }
}

// Export TinyMCE for direct access
export { tinymce };

// Default export
export default {
  tinymce,
  initTinyMCE,
  getEditor,
  removeEditor
};
