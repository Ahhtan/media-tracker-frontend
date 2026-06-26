/**
 * @typedef {Object} Tag
 * @property {number} id
 * @property {string} name
 */

/**
 * @typedef {Object} MediaItem
 * @property {number} id
 * @property {string} title
 * @property {'manga'|'book'|'anime'|'manhwa'|'novel'} media_type
 * @property {'planned'|'reading'|'watching'|'completed'|'dropped'} status
 * @property {number|null} rating
 * @property {string|null} progress
 * @property {string|null} notes
 * @property {Tag[]} tags
 * @property {string} created_at
 * @property {string} updated_at
 */