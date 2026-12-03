import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LaunchPermissionListSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyImageAttributeRouter = t.router({
  getActionModifyImageAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.optional(v.string()),
        Description: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a String.'),
          ),
        ),
        ImageId: v.string(),
        LaunchPermission: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Add: v.intersect([
                  LaunchPermissionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
                    ),
                  ),
                ]),
                Remove: v.intersect([
                  LaunchPermissionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a launch permission modification.'),
          ),
        ),
        OperationType: v.optional(v.picklist(['add', 'remove'])),
        ProductCode: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        UserGroup: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        UserId: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Value: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        OrganizationArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        OrganizationalUnitArn: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ImdsSupport: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a String.'),
          ),
        ),
        Action: v.literal('ModifyImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyImageAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyImageAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
