import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateS3ResourcesRequestSchema,
  DisassociateS3ResourcesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceDisassociateS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceDisassociateS3Resources: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateS3ResourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateS3ResourcesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
