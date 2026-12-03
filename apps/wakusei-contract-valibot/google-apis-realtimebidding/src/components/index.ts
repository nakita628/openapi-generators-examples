import * as v from 'valibot'

export const ActivateBiddingFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request to activate a bidding function.'),
)

export type ActivateBiddingFunctionRequestSchema = v.InferOutput<
  typeof ActivateBiddingFunctionRequestSchema
>

export const ArchiveBiddingFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to archive a bidding function.'),
)

export type ArchiveBiddingFunctionRequestSchema = v.InferOutput<
  typeof ArchiveBiddingFunctionRequestSchema
>

export const BiddingFunctionSchema = v.pipe(
  v.partial(
    v.object({
      biddingFunction: v.pipe(
        v.string(),
        v.description('The raw Javascript source code of the bidding function.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED']),
        v.description('Output only. The state of the bidding function.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
          'FUNCTION_TYPE_UNSPECIFIED',
          'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
          'FLEDGE_BIDDING_FUNCTION',
        ]),
        v.description('The type of the bidding function to be created.'),
      ),
    }),
  ),
  v.description(
    'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
  ),
)

export type BiddingFunctionSchema = v.InferOutput<typeof BiddingFunctionSchema>

export const ListBiddingFunctionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      biddingFunctions: v.pipe(
        v.array(BiddingFunctionSchema),
        v.description("A list of a bidder's bidding functions."),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
        ),
      ),
    }),
  ),
  v.description("A response containing a list of a bidder's bidding functions."),
)

export type ListBiddingFunctionsResponseSchema = v.InferOutput<
  typeof ListBiddingFunctionsResponseSchema
>
