import * as v from 'valibot'

export const DataSetListSchema = v.partial(
  v.object({
    total: v.pipe(v.number(), v.integer()),
    apis: v.array(
      v.partial(
        v.object({
          apiKey: v.pipe(v.string(), v.description('To be used as a dataset parameter value')),
          apiVersionNumber: v.pipe(
            v.string(),
            v.description('To be used as a version parameter value'),
          ),
          apiUrl: v.pipe(v.string(), v.description("The URL describing the dataset's fields")),
          apiDocumentationUrl: v.pipe(
            v.string(),
            v.description('A URL to the API console for each API'),
          ),
        }),
      ),
    ),
  }),
)

export type DataSetListSchema = v.InferOutput<typeof DataSetListSchema>
