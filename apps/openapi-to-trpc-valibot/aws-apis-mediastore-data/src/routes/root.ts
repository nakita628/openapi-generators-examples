import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeleteObjectResponseSchema,
  DescribeObjectResponseSchema,
  GetObjectResponseSchema,
  ListItemsResponseSchema,
  PutObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPath: t.procedure
    .input(
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
      }),
    )
    .output(GetObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPath: t.procedure
    .input(
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
        Body: v.pipe(v.string(), v.description('The bytes to be stored. ')),
      }),
    )
    .output(PutObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePath: t.procedure
    .input(
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
      }),
    )
    .output(DeleteObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPath: t.procedure
    .input(
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
        ),
      }),
    )
    .output(DescribeObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .input(
      v.partial(
        v.object({
          Path: v.pipe(
            v.string(),
            v.regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/),
            v.minCodePoints(0),
            v.maxCodePoints(900),
          ),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
