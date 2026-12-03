import { Schema } from 'effect'

export const ActivateBiddingFunctionRequestSchema = Schema.Struct({}).annotate({
  description: 'The request to activate a bidding function.',
})

export type ActivateBiddingFunctionRequestSchema = Schema.Schema.Type<
  typeof ActivateBiddingFunctionRequestSchema
>

export const ArchiveBiddingFunctionRequestSchema = Schema.Struct({}).annotate({
  description: 'A request to archive a bidding function.',
})

export type ArchiveBiddingFunctionRequestSchema = Schema.Schema.Type<
  typeof ArchiveBiddingFunctionRequestSchema
>

export const BiddingFunctionSchema = Schema.Struct({
  biddingFunction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The raw Javascript source code of the bidding function.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED']).annotate({
      description: 'Output only. The state of the bidding function.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'FUNCTION_TYPE_UNSPECIFIED',
      'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
      'FLEDGE_BIDDING_FUNCTION',
    ]).annotate({ description: 'The type of the bidding function to be created.' }),
  ),
}).annotate({
  description:
    'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
})

export type BiddingFunctionSchema = Schema.Schema.Type<typeof BiddingFunctionSchema>

export const ListBiddingFunctionsResponseSchema = Schema.Struct({
  biddingFunctions: Schema.optionalKey(
    Schema.Array(BiddingFunctionSchema).annotate({
      description: "A list of a bidder's bidding functions.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
    }),
  ),
}).annotate({ description: "A response containing a list of a bidder's bidding functions." })

export type ListBiddingFunctionsResponseSchema = Schema.Schema.Type<
  typeof ListBiddingFunctionsResponseSchema
>
