import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoadPermissionListRequestSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyFpgaImageAttributeRouter = t.router({
  getActionModifyFpgaImageAttribute: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        FpgaImageId: v.string(),
        Attribute: v.optional(
          v.picklist(['description', 'name', 'loadPermission', 'productCodes']),
        ),
        OperationType: v.optional(v.picklist(['add', 'remove'])),
        UserId: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        UserGroup: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ProductCode: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        LoadPermission: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Add: v.intersect([
                  LoadPermissionListRequestSchema,
                  v.pipe(v.any(), v.description('The load permissions to add.')),
                ]),
                Remove: v.intersect([
                  LoadPermissionListRequestSchema,
                  v.pipe(v.any(), v.description('The load permissions to remove.')),
                ]),
              }),
            ),
            v.description(
              'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
            ),
          ),
        ),
        Description: v.optional(v.string()),
        Name: v.optional(v.string()),
        Action: v.literal('ModifyFpgaImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyFpgaImageAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyFpgaImageAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
