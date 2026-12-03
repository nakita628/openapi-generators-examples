import * as z from 'zod'

export const ActivateBiddingFunctionRequestSchema = z
  .object({})
  .meta({ description: 'The request to activate a bidding function.' })

export type ActivateBiddingFunctionRequestSchema = z.infer<
  typeof ActivateBiddingFunctionRequestSchema
>

export const ArchiveBiddingFunctionRequestSchema = z
  .object({})
  .meta({ description: 'A request to archive a bidding function.' })

export type ArchiveBiddingFunctionRequestSchema = z.infer<
  typeof ArchiveBiddingFunctionRequestSchema
>

export const BiddingFunctionSchema = z
  .object({
    biddingFunction: z
      .string()
      .meta({ description: 'The raw Javascript source code of the bidding function.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED'])
      .meta({ description: 'Output only. The state of the bidding function.', readOnly: true })
      .exactOptional(),
    type: z
      .enum([
        'FUNCTION_TYPE_UNSPECIFIED',
        'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
        'FLEDGE_BIDDING_FUNCTION',
      ])
      .meta({ description: 'The type of the bidding function to be created.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
  })

export type BiddingFunctionSchema = z.infer<typeof BiddingFunctionSchema>

export const ListBiddingFunctionsResponseSchema = z
  .object({
    biddingFunctions: z
      .array(BiddingFunctionSchema)
      .meta({ description: "A list of a bidder's bidding functions." })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
      })
      .exactOptional(),
  })
  .meta({ description: "A response containing a list of a bidder's bidding functions." })

export type ListBiddingFunctionsResponseSchema = z.infer<typeof ListBiddingFunctionsResponseSchema>
