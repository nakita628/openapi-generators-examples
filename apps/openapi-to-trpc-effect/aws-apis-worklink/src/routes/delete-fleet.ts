import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteFleetRouter = t.router({
  postDeleteFleet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FleetArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The ARN of the fleet.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteFleetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
