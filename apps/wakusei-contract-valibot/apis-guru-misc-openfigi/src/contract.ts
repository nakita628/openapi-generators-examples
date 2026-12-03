import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        key: v.picklist([
          'idType',
          'exchCode',
          'micCode',
          'currency',
          'marketSecDes',
          'securityType',
          'securityType2',
        ]),
      }),
    )
    .output(v.partial(v.object({ values: v.array(v.string()) }))),
}
