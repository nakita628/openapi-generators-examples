import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateVolumePermissionListSchema,
  SecurityGroupNameSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifySnapshotAttributeRouter = t.router({
  getActionModifySnapshotAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.optional(v.picklist(['productCodes', 'createVolumePermission'])),
        CreateVolumePermission: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Add: v.intersect([
                  CreateVolumePermissionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Adds the specified Amazon Web Services account ID or group to the list.',
                    ),
                  ),
                ]),
                Remove: v.intersect([
                  CreateVolumePermissionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Removes the specified Amazon Web Services account ID or group from the list.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes modifications to the list of create volume permissions for a volume.',
            ),
          ),
        ),
        UserGroup: v.optional(v.array(v.intersect([SecurityGroupNameSchema, v.any()]))),
        OperationType: v.optional(v.picklist(['add', 'remove'])),
        SnapshotId: v.string(),
        UserId: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifySnapshotAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ModifySnapshotAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
