import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeStorediSCSIVolumesInputSchema,
  DescribeStorediSCSIVolumesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumes: t.procedure
    .input(DescribeStorediSCSIVolumesInputSchema)
    .output(DescribeStorediSCSIVolumesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
