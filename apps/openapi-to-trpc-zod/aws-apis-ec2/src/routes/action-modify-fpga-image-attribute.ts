import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LoadPermissionListRequestSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyFpgaImageAttributeRouter = t.router({
  getActionModifyFpgaImageAttribute: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        FpgaImageId: z.string(),
        Attribute: z
          .enum(['description', 'name', 'loadPermission', 'productCodes'])
          .exactOptional(),
        OperationType: z.enum(['add', 'remove']).exactOptional(),
        UserId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        UserGroup: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ProductCode: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        LoadPermission: z
          .object({
            Add: z
              .intersection(
                LoadPermissionListRequestSchema,
                z.any().meta({ description: 'The load permissions to add.' }),
              )
              .exactOptional(),
            Remove: z
              .intersection(
                LoadPermissionListRequestSchema,
                z.any().meta({ description: 'The load permissions to remove.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
          })
          .exactOptional(),
        Description: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        Action: z.literal('ModifyFpgaImageAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyFpgaImageAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyFpgaImageAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
