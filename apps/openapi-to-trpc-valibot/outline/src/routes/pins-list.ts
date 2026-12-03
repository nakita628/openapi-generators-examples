import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationSchema, PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsListRouter = t.router({
  postPinsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description('The collection to list pins for. Omit to list home screen pins.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(PinSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
