import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCachediSCSIVolumesInputSchema,
  DescribeCachediSCSIVolumesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCachediSCSIVolumesInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeCachediSCSIVolumesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
