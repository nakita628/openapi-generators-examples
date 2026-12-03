import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LaunchPermissionListSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyImageAttributeRouter = t.router({
  getActionModifyImageAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.string().exactOptional(),
        Description: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        ImageId: z.string(),
        LaunchPermission: z
          .object({
            Add: z
              .intersection(
                LaunchPermissionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
                  }),
              )
              .exactOptional(),
            Remove: z
              .intersection(
                LaunchPermissionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a launch permission modification.' })
          .exactOptional(),
        OperationType: z.enum(['add', 'remove']).exactOptional(),
        ProductCode: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        UserGroup: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        UserId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Value: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        OrganizationArn: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        OrganizationalUnitArn: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ImdsSupport: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        Action: z.literal('ModifyImageAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyImageAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyImageAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
