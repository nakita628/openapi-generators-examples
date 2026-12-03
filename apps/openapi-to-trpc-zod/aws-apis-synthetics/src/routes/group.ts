import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociateResourceResponseSchema,
  CreateGroupResponseSchema,
  DeleteGroupResponseSchema,
  DisassociateResourceResponseSchema,
  GetGroupResponseSchema,
  ListGroupResourcesResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const groupRouter = t.router({
  patchGroupGroupIdentifierAssociate: t.procedure
    .input(
      z.object({
        groupIdentifier: z.string().min(1).max(128),
        ResourceArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          )
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the canary that you want to associate with the specified group.',
          }),
      }),
    )
    .output(AssociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroup: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdentifier: t.procedure
    .input(z.object({ groupIdentifier: z.string().min(1).max(128) }))
    .output(GetGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupGroupIdentifier: t.procedure
    .input(z.object({ groupIdentifier: z.string().min(1).max(128) }))
    .output(DeleteGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupGroupIdentifierDisassociate: t.procedure
    .input(
      z.object({
        groupIdentifier: z.string().min(1).max(128),
        ResourceArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          )
          .min(1)
          .max(2048)
          .meta({
            description: 'The ARN of the canary that you want to remove from the specified group.',
          }),
      }),
    )
    .output(DisassociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdentifierResources: t.procedure
    .input(
      z.object({
        groupIdentifier: z.string().min(1).max(128),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListGroupResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
