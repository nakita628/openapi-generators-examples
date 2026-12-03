import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetStandardsControlAssociationsResponseSchema,
  BatchUpdateStandardsControlAssociationsResponseSchema,
  StandardsControlAssociationIdSchema,
  StandardsControlAssociationUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const associationsRouter = t.router({
  postAssociationsBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsControlAssociationIds: Schema.Array(
            StandardsControlAssociationIdSchema,
          ).annotate({
            description:
              ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetStandardsControlAssociationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsControlAssociationUpdates: Schema.Array(
            StandardsControlAssociationUpdateSchema,
          ).annotate({
            description:
              ' Updates the enablement status of a security control in a specified standard. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateStandardsControlAssociationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
