import { os } from '@orpc/server'
import * as z from 'zod'
import { DataSetListSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['metadata'],
    summary: 'List available data sets',
    successDescription: 'Returns a list of data sets',
  })
  .output(DataSetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetVersionFields = os
  .route({
    method: 'GET',
    path: '/{dataset}/{version}/fields',
    tags: ['metadata'],
    summary:
      'Provides the general information about the API and the list of fields that can be used to query the dataset.',
    description:
      "This GET API returns the list of all the searchable field names that are in the oa_citations. Please see the 'fields' attribute which returns an array of field names. Each field or a combination of fields can be searched using the syntax options shown below.",
    successDescription:
      'The dataset API for the given version is found and it is accessible to consume.',
  })
  .input(z.object({ dataset: z.string(), version: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetVersionRecords = os
  .route({
    method: 'POST',
    path: '/{dataset}/{version}/records',
    tags: ['search'],
    summary: 'Provides search capability for the data set with the given search criteria.',
    description:
      "This API is based on Solr/Lucense Search. The data is indexed using SOLR. This GET API returns the list of all the searchable field names that are in the Solr Index. Please see the 'fields' attribute which returns an array of field names. Each field or a combination of fields can be searched using the Solr/Lucene Syntax. Please refer https://lucene.apache.org/core/3_6_2/queryparsersyntax.html#Overview for the query syntax. List of field names that are searchable can be determined using above GET api.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({ version: z.string().default('v1'), dataset: z.string().default('oa_citations') }),
  )
  .output(z.array(z.record(z.string(), z.object({}))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
