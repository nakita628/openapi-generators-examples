import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreditUnitSchema } from '../components'

const t = initTRPC.create()

export const creditUnitsRouter = t.router({
  getCreditUnits: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['active', 'archived']),
                  v.description(
                    '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['active', 'archived']),
                  v.description(
                    '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['active'], deprecated: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['ai-tokens'], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  credit_unit: v.pipe(
                    CreditUnitSchema,
                    v.description('Resource object representing credit_unit'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnits: t.procedure
    .output(
      v.pipe(
        v.object({
          credit_unit: v.pipe(
            CreditUnitSchema,
            v.description('Resource object representing credit unit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdArchiveCommand: t.procedure
    .input(v.object({ 'credit-unit-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          credit_unit: v.pipe(
            CreditUnitSchema,
            v.description('Resource object representing credit unit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitId: t.procedure
    .input(v.object({ 'credit-unit-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          credit_unit: v.pipe(
            CreditUnitSchema,
            v.description('Resource object representing credit unit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdReactivateCommand: t.procedure
    .input(v.object({ 'credit-unit-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          credit_unit: v.pipe(
            CreditUnitSchema,
            v.description('Resource object representing credit unit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
