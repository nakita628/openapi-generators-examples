import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateS3ResourcesRequestSchema,
  DisassociateS3ResourcesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceDisassociateS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceDisassociateS3Resources: t.procedure
    .input(DisassociateS3ResourcesRequestSchema)
    .output(DisassociateS3ResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
