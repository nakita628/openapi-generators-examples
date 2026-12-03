import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionReplaceIamInstanceProfileAssociationRouter = t.router({
  getActionReplaceIamInstanceProfileAssociation: t.procedure
    .input(
      z.object({
        IamInstanceProfile: z
          .object({
            Arn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the instance profile.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an IAM instance profile.' }),
        AssociationId: z.string(),
        Action: z.literal('ReplaceIamInstanceProfileAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceIamInstanceProfileAssociation: t.procedure
    .input(
      z.object({
        Action: z.literal('ReplaceIamInstanceProfileAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
