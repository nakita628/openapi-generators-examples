import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeStorediSCSIVolumesInputSchema,
  DescribeStorediSCSIVolumesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStorediSCSIVolumesInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStorediSCSIVolumesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
