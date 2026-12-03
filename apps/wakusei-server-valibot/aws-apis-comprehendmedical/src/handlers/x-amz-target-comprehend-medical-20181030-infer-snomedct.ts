import { os } from '@orpc/server'
import { InferSNOMEDCTRequestSchema, InferSNOMEDCTResponseSchema } from '../components'

export const postXAmzTargetComprehendMedical20181030InferSNOMEDCT = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
    description:
      ' InferSNOMEDCT detects possible medical concepts as entities and links them to codes from the Systematized Nomenclature of Medicine, Clinical Terms (SNOMED-CT) ontology',
    successDescription: 'Success',
  })
  .input(InferSNOMEDCTRequestSchema)
  .output(InferSNOMEDCTResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
