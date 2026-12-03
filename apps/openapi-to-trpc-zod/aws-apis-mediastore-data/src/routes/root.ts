import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
      }),
    )
    .output(GetObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPath: t.procedure
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
        Body: z.string().meta({ description: 'The bytes to be stored. ' }),
      }),
    )
    .output(PutObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePath: t.procedure
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
      }),
    )
    .output(DeleteObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPath: t.procedure
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
      }),
    )
    .output(DescribeObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .input(
      z.object({
        Path: z
          .string()
          .regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
          .min(0)
          .max(900)
          .exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
