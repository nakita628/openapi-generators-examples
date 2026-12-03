import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddOrderDealsResponseSchema,
  AddOrderNotesResponseSchema,
  BuyerSchema,
  ContactInformationSchema,
  CreateOrdersResponseSchema,
  DeleteOrderDealsResponseSchema,
  EditAllOrderDealsResponseSchema,
  GetOrderDealsResponseSchema,
  GetOrderNotesResponseSchema,
  GetOrdersResponseSchema,
  MarketplaceDealSchema,
  MarketplaceLabelSchema,
  MarketplaceNoteSchema,
  PrivateDataSchema,
  ProposalSchema,
  SellerSchema,
} from '../components'

export const postProposalsInsert = os
  .route({
    method: 'POST',
    path: '/proposals/insert',
    tags: ['proposals'],
    description: 'Create the given list of proposals',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'proposals?': type(ProposalSchema).array().describe('The list of proposals to create.'),
      'webPropertyCode?': type('string').describe(
        'Web property id of the seller creating these orders',
      ),
    }),
  )
  .output(CreateOrdersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProposalsSearch = os
  .route({
    method: 'GET',
    path: '/proposals/search',
    tags: ['proposals'],
    description: 'Search for proposals using pql query',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'pqlQuery?': type('string'),
    }),
  )
  .output(GetOrdersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProposalsProposalId = os
  .route({
    method: 'GET',
    path: '/proposals/{proposalId}',
    tags: ['proposals'],
    description: 'Get a proposal given its id',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProposalsProposalIdDeals = os
  .route({
    method: 'GET',
    path: '/proposals/{proposalId}/deals',
    tags: ['marketplacedeals'],
    description: 'List all the deals for a given proposal',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'pqlQuery?': type('string'),
    }),
  )
  .output(GetOrderDealsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProposalsProposalIdDealsDelete = os
  .route({
    method: 'POST',
    path: '/proposals/{proposalId}/deals/delete',
    tags: ['marketplacedeals'],
    description: 'Delete the specified deals from the proposal',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'dealIds?': type('string[]').describe('List of deals to delete for a given proposal'),
      'proposalRevisionNumber?': type('string').describe(
        'The last known proposal revision number.',
      ),
      'updateAction?': type('string').describe(
        'Indicates an optional action to take on the proposal',
      ),
    }),
  )
  .output(DeleteOrderDealsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProposalsProposalIdDealsInsert = os
  .route({
    method: 'POST',
    path: '/proposals/{proposalId}/deals/insert',
    tags: ['marketplacedeals'],
    description: 'Add new deals for the specified proposal',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'deals?': type(MarketplaceDealSchema).array().describe('The list of deals to add'),
      'proposalRevisionNumber?': type('string').describe(
        'The last known proposal revision number.',
      ),
      'updateAction?': type('string').describe(
        'Indicates an optional action to take on the proposal',
      ),
    }),
  )
  .output(AddOrderDealsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProposalsProposalIdDealsUpdate = os
  .route({
    method: 'POST',
    path: '/proposals/{proposalId}/deals/update',
    tags: ['marketplacedeals'],
    description: 'Replaces all the deals in the proposal with the passed in deals',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'deals?': type(MarketplaceDealSchema)
        .array()
        .describe(
          'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
        ),
      'proposal?': ProposalSchema,
      'proposalRevisionNumber?': type('string').describe(
        'The last known revision number for the proposal.',
      ),
      'updateAction?': type('string').describe(
        'Indicates an optional action to take on the proposal',
      ),
    }),
  )
  .output(EditAllOrderDealsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProposalsProposalIdNotes = os
  .route({
    method: 'GET',
    path: '/proposals/{proposalId}/notes',
    tags: ['marketplacenotes'],
    description: 'Get all the notes associated with a proposal',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'pqlQuery?': type('string'),
    }),
  )
  .output(GetOrderNotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProposalsProposalIdNotesInsert = os
  .route({
    method: 'POST',
    path: '/proposals/{proposalId}/notes/insert',
    tags: ['marketplacenotes'],
    description: 'Add notes to the proposal',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'notes?': type(MarketplaceNoteSchema).array().describe('The list of notes to add.'),
    }),
  )
  .output(AddOrderNotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProposalsProposalIdSetupcomplete = os
  .route({
    method: 'POST',
    path: '/proposals/{proposalId}/setupcomplete',
    tags: ['proposals'],
    description: 'Update the given proposal to indicate that setup has been completed.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProposalsProposalIdRevisionNumberUpdateAction = os
  .route({
    method: 'PUT',
    path: '/proposals/{proposalId}/{revisionNumber}/{updateAction}',
    tags: ['proposals'],
    description: 'Update the given proposal',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      revisionNumber: type('string'),
      updateAction: type(
        "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
      ),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'billedBuyer?': BuyerSchema,
      'buyer?': BuyerSchema,
      'buyerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Optional contact information of the buyer. (seller-readonly)'),
      'buyerPrivateData?': PrivateDataSchema,
      'dbmAdvertiserIds?': type('string[]').describe(
        'IDs of DBM advertisers permission to this proposal.',
      ),
      'hasBuyerSignedOff?': type('boolean').describe(
        'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
      ),
      'hasSellerSignedOff?': type('boolean').describe(
        'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
      ),
      'inventorySource?': type('string').describe(
        'What exchange will provide this inventory (readonly, except on create).',
      ),
      'isRenegotiating?': type('boolean').describe(
        'True if the proposal is being renegotiated (readonly).',
      ),
      'isSetupComplete?': type('boolean').describe(
        'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
      ),
      'labels?': type(MarketplaceLabelSchema)
        .array()
        .describe('List of labels associated with the proposal. (readonly)'),
      'lastUpdaterOrCommentorRole?': type('string').describe(
        'The role of the last user that either updated the proposal or left a comment. (readonly)',
      ),
      'name?': type('string').describe('The name for the proposal (updatable)'),
      'negotiationId?': type('string').describe(
        'Optional negotiation id if this proposal is a preferred deal proposal.',
      ),
      'originatorRole?': type('string').describe(
        'Indicates whether the buyer/seller created the proposal.(readonly)',
      ),
      'privateAuctionId?': type('string').describe(
        'Optional private auction id if this proposal is a private auction proposal.',
      ),
      'proposalState?': type('string').describe('The current state of the proposal. (readonly)'),
      'revisionTimeMs?': type('string').describe(
        'The time (ms since epoch) when the proposal was last revised (readonly).',
      ),
      'seller?': SellerSchema,
      'sellerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Optional contact information of the seller (buyer-readonly).'),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProposalsProposalIdRevisionNumberUpdateAction = os
  .route({
    method: 'PATCH',
    path: '/proposals/{proposalId}/{revisionNumber}/{updateAction}',
    tags: ['proposals'],
    description: 'Update the given proposal. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      proposalId: type('string'),
      revisionNumber: type('string'),
      updateAction: type(
        "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
      ),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'billedBuyer?': BuyerSchema,
      'buyer?': BuyerSchema,
      'buyerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Optional contact information of the buyer. (seller-readonly)'),
      'buyerPrivateData?': PrivateDataSchema,
      'dbmAdvertiserIds?': type('string[]').describe(
        'IDs of DBM advertisers permission to this proposal.',
      ),
      'hasBuyerSignedOff?': type('boolean').describe(
        'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
      ),
      'hasSellerSignedOff?': type('boolean').describe(
        'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
      ),
      'inventorySource?': type('string').describe(
        'What exchange will provide this inventory (readonly, except on create).',
      ),
      'isRenegotiating?': type('boolean').describe(
        'True if the proposal is being renegotiated (readonly).',
      ),
      'isSetupComplete?': type('boolean').describe(
        'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
      ),
      'labels?': type(MarketplaceLabelSchema)
        .array()
        .describe('List of labels associated with the proposal. (readonly)'),
      'lastUpdaterOrCommentorRole?': type('string').describe(
        'The role of the last user that either updated the proposal or left a comment. (readonly)',
      ),
      'name?': type('string').describe('The name for the proposal (updatable)'),
      'negotiationId?': type('string').describe(
        'Optional negotiation id if this proposal is a preferred deal proposal.',
      ),
      'originatorRole?': type('string').describe(
        'Indicates whether the buyer/seller created the proposal.(readonly)',
      ),
      'privateAuctionId?': type('string').describe(
        'Optional private auction id if this proposal is a private auction proposal.',
      ),
      'proposalState?': type('string').describe('The current state of the proposal. (readonly)'),
      'revisionTimeMs?': type('string').describe(
        'The time (ms since epoch) when the proposal was last revised (readonly).',
      ),
      'seller?': SellerSchema,
      'sellerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Optional contact information of the seller (buyer-readonly).'),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
