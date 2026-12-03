import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateFpgaImageRouter = t.router({
  getActionCreateFpgaImage: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InputStorageLocation: v.pipe(
          v.partial(
            v.object({
              Bucket: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the S3 bucket.')),
              ]),
              Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The key.'))]),
            }),
          ),
          v.description('Describes a storage location in Amazon S3.'),
        ),
        LogsStorageLocation: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Bucket: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The name of the S3 bucket.')),
                ]),
                Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The key.'))]),
              }),
            ),
            v.description('Describes a storage location in Amazon S3.'),
          ),
        ),
        Description: v.optional(v.string()),
        Name: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateFpgaImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateFpgaImage: t.procedure
    .input(v.object({ Action: v.literal('CreateFpgaImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
