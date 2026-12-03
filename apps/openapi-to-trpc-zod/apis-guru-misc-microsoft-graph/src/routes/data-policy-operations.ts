import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphDataPolicyOperationCollectionResponseSchema,
  MicrosoftGraphDataPolicyOperationSchema,
} from '../components'

const t = initTRPC.create()

export const dataPolicyOperationsRouter = t.router({
  getDataPolicyOperations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'completedDateTime',
              'completedDateTime desc',
              'progress',
              'progress desc',
              'status',
              'status desc',
              'storageLocation',
              'storageLocation desc',
              'submittedDateTime',
              'submittedDateTime desc',
              'userId',
              'userId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedDateTime',
              'progress',
              'status',
              'storageLocation',
              'submittedDateTime',
              'userId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDataPolicyOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataPolicyOperations: t.procedure
    .input(MicrosoftGraphDataPolicyOperationSchema)
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataPolicyOperationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(
      z.object({
        'dataPolicyOperation-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'completedDateTime',
              'progress',
              'status',
              'storageLocation',
              'submittedDateTime',
              'userId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(z.object({ 'dataPolicyOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(
      z.object({
        'dataPolicyOperation-id': z.string(),
        body: MicrosoftGraphDataPolicyOperationSchema,
      }),
    )
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
