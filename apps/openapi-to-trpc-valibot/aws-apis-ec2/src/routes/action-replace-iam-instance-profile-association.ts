import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionReplaceIamInstanceProfileAssociationRouter = t.router({
  getActionReplaceIamInstanceProfileAssociation: t.procedure
    .input(
      v.object({
        IamInstanceProfile: v.pipe(
          v.partial(
            v.object({
              Arn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) of the instance profile.'),
                ),
              ]),
              Name: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the instance profile.')),
              ]),
            }),
          ),
          v.description('Describes an IAM instance profile.'),
        ),
        AssociationId: v.string(),
        Action: v.literal('ReplaceIamInstanceProfileAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceIamInstanceProfileAssociation: t.procedure
    .input(
      v.object({
        Action: v.literal('ReplaceIamInstanceProfileAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
