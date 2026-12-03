import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListAliasesOutputSchema,
  NonEmptyStringSchema,
  RoutingStrategyTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListAliasesRouter = t.router({
  postXAmzTargetGameLiftListAliases: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RoutingStrategyType: z
          .intersection(
            RoutingStrategyTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The routing type to filter results on. Use this parameter to retrieve only aliases with a certain routing type. To retrieve all aliases, leave this parameter empty.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> -- The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> -- The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RoutingStrategy.html">RoutingStrategy</a> message embedded.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        Name: z
          .intersection(
            NonEmptyStringSchema,
            z
              .any()
              .meta({
                description:
                  'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAliasesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
