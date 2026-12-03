import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateS3ResourcesRequestSchema, AssociateS3ResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceAssociateS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceAssociateS3Resources: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateS3ResourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateS3ResourcesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
