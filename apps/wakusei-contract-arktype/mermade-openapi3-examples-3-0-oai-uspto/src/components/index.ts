import { type } from 'arktype'

export const DataSetListSchema = type({
  'total?': 'number.integer',
  'apis?': type(
    type({
      'apiKey?': type('string').describe('To be used as a dataset parameter value'),
      'apiVersionNumber?': type('string').describe('To be used as a version parameter value'),
      'apiUrl?': type('string').describe("The URL describing the dataset's fields"),
      'apiDocumentationUrl?': type('string').describe('A URL to the API console for each API'),
    }),
  ).array(),
})

export type DataSetListSchema = typeof DataSetListSchema.infer
