import { oc } from '@orpc/contract'

export const contract = {
  postDetect: oc.route({
    method: 'POST',
    path: '/detect',
    tags: ['translate'],
    summary: 'Detect the language of a single text',
    successDescription: 'Detections',
  }),
  getFrontendSettings: oc.route({
    method: 'GET',
    path: '/frontend/settings',
    tags: ['frontend'],
    summary: 'Retrieve frontend specific settings',
    successDescription: 'frontend settings',
  }),
  getLanguages: oc.route({
    method: 'GET',
    path: '/languages',
    tags: ['translate'],
    summary: 'Retrieve list of supported languages',
    successDescription: 'List of languages',
  }),
  postSuggest: oc.route({
    method: 'POST',
    path: '/suggest',
    tags: ['feedback'],
    summary: 'Submit a suggestion to improve a translation',
    successDescription: 'Success',
  }),
  postTranslate: oc.route({
    method: 'POST',
    path: '/translate',
    tags: ['translate'],
    summary: 'Translate text from a language to another',
    successDescription: 'Translated text',
  }),
  postTranslateFile: oc.route({
    method: 'POST',
    path: '/translate_file',
    tags: ['translate'],
    summary: 'Translate file from a language to another',
    successDescription: 'Translated file',
  }),
}
