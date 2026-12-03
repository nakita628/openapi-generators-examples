import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateActionTargetResponseSchema,
  DeleteActionTargetResponseSchema,
  DescribeActionTargetsResponseSchema,
  NonEmptyStringSchema,
  UpdateActionTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const actionTargetsRouter = t.router({
  postActionTargets: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description: 'The name of the custom action target. Can contain up to 20 characters.',
          }),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The description for the custom action target.' }),
        Id: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          }),
      }),
    )
    .output(CreateActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionTargetsActionTargetArn: t.procedure
    .input(z.object({ ActionTargetArn: z.string().regex(/.*\S.*/) }))
    .output(DeleteActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActionTargetsActionTargetArn: t.procedure
    .input(
      z.object({
        ActionTargetArn: z.string().regex(/.*\S.*/),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The updated name of the custom action target.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The updated description for the custom action target.' })
          .exactOptional(),
      }),
    )
    .output(UpdateActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTargetsGet: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ActionTargetArns: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'A list of custom action target ARNs for the custom action targets to retrieve.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeActionTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
