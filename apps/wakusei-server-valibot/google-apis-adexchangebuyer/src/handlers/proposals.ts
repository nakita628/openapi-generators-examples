import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      proposals: v.optional(
        v.pipe(v.array(ProposalSchema), v.description('The list of proposals to create.')),
      ),
      webPropertyCode: v.optional(
        v.pipe(v.string(), v.description('Web property id of the seller creating these orders')),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      pqlQuery: v.optional(v.string()),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      pqlQuery: v.optional(v.string()),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      dealIds: v.optional(
        v.pipe(v.array(v.string()), v.description('List of deals to delete for a given proposal')),
      ),
      proposalRevisionNumber: v.optional(
        v.pipe(v.string(), v.description('The last known proposal revision number.')),
      ),
      updateAction: v.optional(
        v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      deals: v.optional(
        v.pipe(v.array(MarketplaceDealSchema), v.description('The list of deals to add')),
      ),
      proposalRevisionNumber: v.optional(
        v.pipe(v.string(), v.description('The last known proposal revision number.')),
      ),
      updateAction: v.optional(
        v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      deals: v.optional(
        v.pipe(
          v.array(MarketplaceDealSchema),
          v.description(
            'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
          ),
        ),
      ),
      proposal: v.optional(ProposalSchema),
      proposalRevisionNumber: v.optional(
        v.pipe(v.string(), v.description('The last known revision number for the proposal.')),
      ),
      updateAction: v.optional(
        v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      pqlQuery: v.optional(v.string()),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      notes: v.optional(
        v.pipe(v.array(MarketplaceNoteSchema), v.description('The list of notes to add.')),
      ),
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
    v.object({
      proposalId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      proposalId: v.string(),
      revisionNumber: v.string(),
      updateAction: v.picklist([
        'accept',
        'cancel',
        'propose',
        'proposeAndAccept',
        'unknownAction',
        'updateNonTerms',
      ]),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      billedBuyer: v.optional(BuyerSchema),
      buyer: v.optional(BuyerSchema),
      buyerContacts: v.optional(
        v.pipe(
          v.array(ContactInformationSchema),
          v.description('Optional contact information of the buyer. (seller-readonly)'),
        ),
      ),
      buyerPrivateData: v.optional(PrivateDataSchema),
      dbmAdvertiserIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('IDs of DBM advertisers permission to this proposal.'),
        ),
      ),
      hasBuyerSignedOff: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
          ),
        ),
      ),
      hasSellerSignedOff: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
          ),
        ),
      ),
      inventorySource: v.optional(
        v.pipe(
          v.string(),
          v.description('What exchange will provide this inventory (readonly, except on create).'),
        ),
      ),
      isRenegotiating: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if the proposal is being renegotiated (readonly).'),
        ),
      ),
      isSetupComplete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adexchangebuyer#proposal'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          ),
        ),
      ),
      labels: v.optional(
        v.pipe(
          v.array(MarketplaceLabelSchema),
          v.description('List of labels associated with the proposal. (readonly)'),
        ),
      ),
      lastUpdaterOrCommentorRole: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The role of the last user that either updated the proposal or left a comment. (readonly)',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name for the proposal (updatable)'))),
      negotiationId: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional negotiation id if this proposal is a preferred deal proposal.'),
        ),
      ),
      originatorRole: v.optional(
        v.pipe(
          v.string(),
          v.description('Indicates whether the buyer/seller created the proposal.(readonly)'),
        ),
      ),
      privateAuctionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional private auction id if this proposal is a private auction proposal.',
          ),
        ),
      ),
      proposalState: v.optional(
        v.pipe(v.string(), v.description('The current state of the proposal. (readonly)')),
      ),
      revisionTimeMs: v.optional(
        v.pipe(
          v.string(),
          v.description('The time (ms since epoch) when the proposal was last revised (readonly).'),
        ),
      ),
      seller: v.optional(SellerSchema),
      sellerContacts: v.optional(
        v.pipe(
          v.array(ContactInformationSchema),
          v.description('Optional contact information of the seller (buyer-readonly).'),
        ),
      ),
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
    v.object({
      proposalId: v.string(),
      revisionNumber: v.string(),
      updateAction: v.picklist([
        'accept',
        'cancel',
        'propose',
        'proposeAndAccept',
        'unknownAction',
        'updateNonTerms',
      ]),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      billedBuyer: v.optional(BuyerSchema),
      buyer: v.optional(BuyerSchema),
      buyerContacts: v.optional(
        v.pipe(
          v.array(ContactInformationSchema),
          v.description('Optional contact information of the buyer. (seller-readonly)'),
        ),
      ),
      buyerPrivateData: v.optional(PrivateDataSchema),
      dbmAdvertiserIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('IDs of DBM advertisers permission to this proposal.'),
        ),
      ),
      hasBuyerSignedOff: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
          ),
        ),
      ),
      hasSellerSignedOff: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
          ),
        ),
      ),
      inventorySource: v.optional(
        v.pipe(
          v.string(),
          v.description('What exchange will provide this inventory (readonly, except on create).'),
        ),
      ),
      isRenegotiating: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if the proposal is being renegotiated (readonly).'),
        ),
      ),
      isSetupComplete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adexchangebuyer#proposal'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          ),
        ),
      ),
      labels: v.optional(
        v.pipe(
          v.array(MarketplaceLabelSchema),
          v.description('List of labels associated with the proposal. (readonly)'),
        ),
      ),
      lastUpdaterOrCommentorRole: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The role of the last user that either updated the proposal or left a comment. (readonly)',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name for the proposal (updatable)'))),
      negotiationId: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional negotiation id if this proposal is a preferred deal proposal.'),
        ),
      ),
      originatorRole: v.optional(
        v.pipe(
          v.string(),
          v.description('Indicates whether the buyer/seller created the proposal.(readonly)'),
        ),
      ),
      privateAuctionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional private auction id if this proposal is a private auction proposal.',
          ),
        ),
      ),
      proposalState: v.optional(
        v.pipe(v.string(), v.description('The current state of the proposal. (readonly)')),
      ),
      revisionTimeMs: v.optional(
        v.pipe(
          v.string(),
          v.description('The time (ms since epoch) when the proposal was last revised (readonly).'),
        ),
      ),
      seller: v.optional(SellerSchema),
      sellerContacts: v.optional(
        v.pipe(
          v.array(ContactInformationSchema),
          v.description('Optional contact information of the seller (buyer-readonly).'),
        ),
      ),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
