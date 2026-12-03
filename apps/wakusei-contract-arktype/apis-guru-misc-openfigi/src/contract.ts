import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { BulkMappingJobResultSchema, BulkMappingJobSchema } from './components'

export const contract = {
  postMapping: oc
    .route({
      method: 'POST',
      path: '/mapping',
      description: 'Allows mapping from third-party identifiers to FIGIs.',
      successDescription: 'A list of FIGIs and their metadata.',
    })
    .input(BulkMappingJobSchema)
    .output(BulkMappingJobResultSchema),
  getMappingValuesKey: oc
    .route({
      method: 'GET',
      path: '/mapping/values/{key}',
      description: 'Get values for enum-like fields.',
      successDescription: 'The list of values.',
    })
    .input(
      type({
        key: type(
          "'idType' | 'exchCode' | 'micCode' | 'currency' | 'marketSecDes' | 'securityType' | 'securityType2'",
        ),
      }),
    )
    .output(type({ 'values?': 'string[]' })),
}
