import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreatedResultSchema,
  ItemCreateBodySchema,
  ItemSchema,
  ItemSummarySchema,
  ItemUpdateBodySchema,
} from '../components'

export const getItemGet = os
  .route({
    method: 'GET',
    path: '/item/get',
    summary: 'Get item(s) by id, label or description',
    description:
      "Exactly one of 'id', 'label' or 'description' is required. 'label' and 'description' lookups are searches: they accept 'like', 'limit' and 'offset' and return X-Total-Count. renewal_period contains the stored individual renewal setting, not the effective folder/item deadline.",
    successDescription: 'Matching items (empty array when none)',
  })
  .input(
    type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'label?': type('string'),
      'description?': type('string'),
      'like?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(ItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemInFolders = os
  .route({
    method: 'GET',
    path: '/item/inFolders',
    summary: 'Get items contained in a list of folders',
    successDescription: 'Items in the requested folders (empty array when none)',
  })
  .input(
    type({
      folders: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(ItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemFindByUrl = os
  .route({
    method: 'GET',
    path: '/item/findByUrl',
    summary: 'Find items whose URL matches',
    successDescription: 'Matching items (empty array when none)',
  })
  .input(type({ url: type('string') }))
  .output(type(ItemSummarySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemGetOtp = os
  .route({
    method: 'GET',
    path: '/item/getOtp',
    summary: 'Get the current TOTP code of an item',
    successDescription: 'Current TOTP code',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'otp_code?': 'string',
      'expires_in?': 'number.integer',
      'item_id?': 'number.integer',
      'algorithm?': "'sha1' | 'sha256' | 'sha512'",
      'digits?': '6 | 8',
      'period?': 'number.integer >= 1 & number.integer <= 86400',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemChanges = os
  .route({
    method: 'GET',
    path: '/item/changes',
    summary: 'Changes to apply to a client cache since a revision',
    description:
      'Delta feed for offline clients. Returns the items that changed after the given revision, and the ones the client must drop. Cursor based: store the returned cursor and pass it as `since` on the next call, repeating while `has_more` is true. A `full_sync_required` of true means the cursor cannot be served — read the vault through item/inFolders and adopt the returned cursor. Start there on a first synchronization, with `since=0`.',
    successDescription: 'Changes since the given revision',
  })
  .input(
    type({
      since: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  )
  .output(
    type({
      'cursor?': type('number.integer').describe(
        'Cursor to store and send as `since` on the next call.',
      ),
      'has_more?': type('boolean').describe(
        'More changes are waiting: call again with the returned cursor.',
      ),
      'full_sync_required?': type('boolean').describe(
        'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
      ),
      'changed?': type(ItemSchema).array(),
      'removed?': type(
        type({
          'id?': 'number.integer',
          'revision?': 'number.integer',
          'revision_changed_at?': type('number.integer').describe(
            'Unix UTC timestamp in seconds of the winning journal revision.',
          ),
          'reason?': type("'deleted' | 'purged' | 'out_of_scope'").describe(
            'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemAllTags = os
  .route({
    method: 'GET',
    path: '/item/allTags',
    summary: 'Get the distinct item tags the caller can read',
    successDescription: 'Tag list',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemCreate = os
  .route({
    method: 'POST',
    path: '/item/create',
    summary: 'Create a new item',
    description:
      'All required fields must be present, even if empty. renewal_period is optional and defaults to 0. Idempotency-Key is optional; within the configured offline synchronization window (90 days by default, 0 for no limit) the same user, key and canonical creation intent return the original 201 response without repeating side effects.',
    successStatus: 201,
    successDescription: 'Item created',
  })
  .input(ItemCreateBodySchema)
  .output(CreatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItemUpdate = os
  .route({
    method: 'PUT',
    path: '/item/update',
    summary: 'Update an existing item',
    description:
      "Requires 'id' plus at least one updatable field (label, password, description, login, email, url, tags, anyone_can_modify, icon, folder_id, totp, fields, renewal_period). Moving an item out of a personal folder into a shared one redistributes its encryption keys synchronously, so it must be requested on its own: combining it with any other updatable field returns 422. It returns 422 as well when a source encryption key cannot be recovered (the item stays personal), and 409 when the item was modified concurrently. Moving a shared item into the caller's personal folder deletes the other users' encryption keys in the same step; it returns 422 when the caller does not hold every key of the item yet. A move requires the delete right on the item's current folder and the edit right on the target folder, like the web interface: it returns 403 on a current folder granted as ND or NDNE, or a target folder granted as NE, NDNE or R. Omitting renewal_period preserves it; 0 disables the individual policy without resetting password age. A change to renewal_period returns 409 for an item linked to LAPR while the module is enabled (managed account or endpoint connection credential); an unchanged value is accepted.",
    successDescription: 'Item updated',
  })
  .input(ItemUpdateBodySchema)
  .output(
    type({
      'error?': 'boolean',
      'message?': 'string',
      'item_id?': 'number.integer',
      'revision?': type('number.integer').describe('Revision of the item after the update'),
      'revision_changed_at?': type('number.integer | null').describe(
        'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemDelete = os
  .route({
    method: 'DELETE',
    path: '/item/delete',
    summary: 'Soft-delete an item',
    description:
      'The optional revision is an optimistic-concurrency precondition. Idempotency-Key makes a successful deletion replayable for the configured offline synchronization window (90 days by default, 0 for no limit) without allocating another revision or repeating side effects.',
    successDescription: 'Item deleted',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'revision?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
      ),
    }),
  )
  .output(
    type({
      'error?': 'boolean',
      'message?': 'string',
      'item_id?': 'number.integer',
      'revision?': type('number.integer').describe('Deletion revision exposed by item/changes'),
      'revision_changed_at?': type('number.integer | null').describe(
        'Unix UTC timestamp paired with the deletion revision',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
