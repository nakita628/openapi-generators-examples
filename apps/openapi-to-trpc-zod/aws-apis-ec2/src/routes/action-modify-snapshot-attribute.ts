import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateVolumePermissionListSchema,
  SecurityGroupNameSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifySnapshotAttributeRouter = t.router({
  getActionModifySnapshotAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.enum(['productCodes', 'createVolumePermission']).exactOptional(),
        CreateVolumePermission: z
          .object({
            Add: z
              .intersection(
                CreateVolumePermissionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Adds the specified Amazon Web Services account ID or group to the list.',
                  }),
              )
              .exactOptional(),
            Remove: z
              .intersection(
                CreateVolumePermissionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Removes the specified Amazon Web Services account ID or group from the list.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes modifications to the list of create volume permissions for a volume.',
          })
          .exactOptional(),
        UserGroup: z.array(z.intersection(SecurityGroupNameSchema, z.any())).exactOptional(),
        OperationType: z.enum(['add', 'remove']).exactOptional(),
        SnapshotId: z.string(),
        UserId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifySnapshotAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('ModifySnapshotAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
