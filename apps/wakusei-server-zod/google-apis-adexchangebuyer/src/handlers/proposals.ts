import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      proposals: z
        .array(ProposalSchema)
        .meta({ description: 'The list of proposals to create.' })
        .exactOptional(),
      webPropertyCode: z
        .string()
        .meta({ description: 'Web property id of the seller creating these orders' })
        .exactOptional(),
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
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      pqlQuery: z.string().exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      pqlQuery: z.string().exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      dealIds: z
        .array(z.string())
        .meta({ description: 'List of deals to delete for a given proposal' })
        .exactOptional(),
      proposalRevisionNumber: z
        .string()
        .meta({ description: 'The last known proposal revision number.' })
        .exactOptional(),
      updateAction: z
        .string()
        .meta({ description: 'Indicates an optional action to take on the proposal' })
        .exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      deals: z
        .array(MarketplaceDealSchema)
        .meta({ description: 'The list of deals to add' })
        .exactOptional(),
      proposalRevisionNumber: z
        .string()
        .meta({ description: 'The last known proposal revision number.' })
        .exactOptional(),
      updateAction: z
        .string()
        .meta({ description: 'Indicates an optional action to take on the proposal' })
        .exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      deals: z
        .array(MarketplaceDealSchema)
        .meta({
          description:
            'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
        })
        .exactOptional(),
      proposal: ProposalSchema.exactOptional(),
      proposalRevisionNumber: z
        .string()
        .meta({ description: 'The last known revision number for the proposal.' })
        .exactOptional(),
      updateAction: z
        .string()
        .meta({ description: 'Indicates an optional action to take on the proposal' })
        .exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      pqlQuery: z.string().exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      notes: z
        .array(MarketplaceNoteSchema)
        .meta({ description: 'The list of notes to add.' })
        .exactOptional(),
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
    z.object({
      proposalId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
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
    z.object({
      proposalId: z.string(),
      revisionNumber: z.string(),
      updateAction: z.enum([
        'accept',
        'cancel',
        'propose',
        'proposeAndAccept',
        'unknownAction',
        'updateNonTerms',
      ]),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      billedBuyer: BuyerSchema.exactOptional(),
      buyer: BuyerSchema.exactOptional(),
      buyerContacts: z
        .array(ContactInformationSchema)
        .meta({ description: 'Optional contact information of the buyer. (seller-readonly)' })
        .exactOptional(),
      buyerPrivateData: PrivateDataSchema.exactOptional(),
      dbmAdvertiserIds: z
        .array(z.string())
        .meta({ description: 'IDs of DBM advertisers permission to this proposal.' })
        .exactOptional(),
      hasBuyerSignedOff: z
        .boolean()
        .meta({
          description:
            'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
        })
        .exactOptional(),
      hasSellerSignedOff: z
        .boolean()
        .meta({
          description:
            'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
        })
        .exactOptional(),
      inventorySource: z
        .string()
        .meta({
          description: 'What exchange will provide this inventory (readonly, except on create).',
        })
        .exactOptional(),
      isRenegotiating: z
        .boolean()
        .meta({ description: 'True if the proposal is being renegotiated (readonly).' })
        .exactOptional(),
      isSetupComplete: z
        .boolean()
        .meta({
          description:
            'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('adexchangebuyer#proposal')
        .meta({
          description:
            'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        })
        .exactOptional(),
      labels: z
        .array(MarketplaceLabelSchema)
        .meta({ description: 'List of labels associated with the proposal. (readonly)' })
        .exactOptional(),
      lastUpdaterOrCommentorRole: z
        .string()
        .meta({
          description:
            'The role of the last user that either updated the proposal or left a comment. (readonly)',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name for the proposal (updatable)' })
        .exactOptional(),
      negotiationId: z
        .string()
        .meta({
          description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
        })
        .exactOptional(),
      originatorRole: z
        .string()
        .meta({ description: 'Indicates whether the buyer/seller created the proposal.(readonly)' })
        .exactOptional(),
      privateAuctionId: z
        .string()
        .meta({
          description:
            'Optional private auction id if this proposal is a private auction proposal.',
        })
        .exactOptional(),
      proposalState: z
        .string()
        .meta({ description: 'The current state of the proposal. (readonly)' })
        .exactOptional(),
      revisionTimeMs: z
        .string()
        .meta({
          description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
        })
        .exactOptional(),
      seller: SellerSchema.exactOptional(),
      sellerContacts: z
        .array(ContactInformationSchema)
        .meta({ description: 'Optional contact information of the seller (buyer-readonly).' })
        .exactOptional(),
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
    z.object({
      proposalId: z.string(),
      revisionNumber: z.string(),
      updateAction: z.enum([
        'accept',
        'cancel',
        'propose',
        'proposeAndAccept',
        'unknownAction',
        'updateNonTerms',
      ]),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      billedBuyer: BuyerSchema.exactOptional(),
      buyer: BuyerSchema.exactOptional(),
      buyerContacts: z
        .array(ContactInformationSchema)
        .meta({ description: 'Optional contact information of the buyer. (seller-readonly)' })
        .exactOptional(),
      buyerPrivateData: PrivateDataSchema.exactOptional(),
      dbmAdvertiserIds: z
        .array(z.string())
        .meta({ description: 'IDs of DBM advertisers permission to this proposal.' })
        .exactOptional(),
      hasBuyerSignedOff: z
        .boolean()
        .meta({
          description:
            'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
        })
        .exactOptional(),
      hasSellerSignedOff: z
        .boolean()
        .meta({
          description:
            'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
        })
        .exactOptional(),
      inventorySource: z
        .string()
        .meta({
          description: 'What exchange will provide this inventory (readonly, except on create).',
        })
        .exactOptional(),
      isRenegotiating: z
        .boolean()
        .meta({ description: 'True if the proposal is being renegotiated (readonly).' })
        .exactOptional(),
      isSetupComplete: z
        .boolean()
        .meta({
          description:
            'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('adexchangebuyer#proposal')
        .meta({
          description:
            'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        })
        .exactOptional(),
      labels: z
        .array(MarketplaceLabelSchema)
        .meta({ description: 'List of labels associated with the proposal. (readonly)' })
        .exactOptional(),
      lastUpdaterOrCommentorRole: z
        .string()
        .meta({
          description:
            'The role of the last user that either updated the proposal or left a comment. (readonly)',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name for the proposal (updatable)' })
        .exactOptional(),
      negotiationId: z
        .string()
        .meta({
          description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
        })
        .exactOptional(),
      originatorRole: z
        .string()
        .meta({ description: 'Indicates whether the buyer/seller created the proposal.(readonly)' })
        .exactOptional(),
      privateAuctionId: z
        .string()
        .meta({
          description:
            'Optional private auction id if this proposal is a private auction proposal.',
        })
        .exactOptional(),
      proposalState: z
        .string()
        .meta({ description: 'The current state of the proposal. (readonly)' })
        .exactOptional(),
      revisionTimeMs: z
        .string()
        .meta({
          description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
        })
        .exactOptional(),
      seller: SellerSchema.exactOptional(),
      sellerContacts: z
        .array(ContactInformationSchema)
        .meta({ description: 'Optional contact information of the seller (buyer-readonly).' })
        .exactOptional(),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
