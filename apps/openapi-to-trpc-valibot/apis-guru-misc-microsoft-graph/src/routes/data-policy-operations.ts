import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphDataPolicyOperationCollectionResponseSchema,
  MicrosoftGraphDataPolicyOperationSchema,
} from '../components'

const t = initTRPC.create()

export const dataPolicyOperationsRouter = t.router({
  getDataPolicyOperations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'completedDateTime',
                'progress',
                'status',
                'storageLocation',
                'submittedDateTime',
                'userId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(
      v.object({
        'dataPolicyOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'completedDateTime',
                'progress',
                'status',
                'storageLocation',
                'submittedDateTime',
                'userId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(v.object({ 'dataPolicyOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(
      v.object({
        'dataPolicyOperation-id': v.string(),
        body: MicrosoftGraphDataPolicyOperationSchema,
      }),
    )
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
