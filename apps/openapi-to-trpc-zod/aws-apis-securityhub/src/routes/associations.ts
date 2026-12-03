import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        StandardsControlAssociationIds: z
          .array(StandardsControlAssociationIdSchema)
          .meta({
            description:
              ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
          }),
      }),
    )
    .output(BatchGetStandardsControlAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssociations: t.procedure
    .input(
      z.object({
        StandardsControlAssociationUpdates: z
          .array(StandardsControlAssociationUpdateSchema)
          .meta({
            description:
              ' Updates the enablement status of a security control in a specified standard. ',
          }),
      }),
    )
    .output(BatchUpdateStandardsControlAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
