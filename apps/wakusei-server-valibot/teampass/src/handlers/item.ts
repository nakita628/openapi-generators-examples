import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      label: v.optional(v.string()),
      description: v.optional(v.string()),
      like: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(ItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemInFolders = os
  .route({
    method: 'GET',
    path: '/item/inFolders',
    summary: 'Get items contained in a list of folders',
    successDescription: 'Items in the requested folders (empty array when none)',
  })
  .input(
    v.object({
      folders: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(ItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemFindByUrl = os
  .route({
    method: 'GET',
    path: '/item/findByUrl',
    summary: 'Find items whose URL matches',
    successDescription: 'Matching items (empty array when none)',
  })
  .input(v.object({ url: v.string() }))
  .output(v.array(ItemSummarySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemGetOtp = os
  .route({
    method: 'GET',
    path: '/item/getOtp',
    summary: 'Get the current TOTP code of an item',
    successDescription: 'Current TOTP code',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        otp_code: v.string(),
        expires_in: v.pipe(v.number(), v.integer()),
        item_id: v.pipe(v.number(), v.integer()),
        algorithm: v.picklist(['sha1', 'sha256', 'sha512']),
        digits: v.union([v.literal(6), v.literal(8)]),
        period: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)),
      }),
    ),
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
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        cursor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Cursor to store and send as `since` on the next call.'),
        ),
        has_more: v.pipe(
          v.boolean(),
          v.description('More changes are waiting: call again with the returned cursor.'),
        ),
        full_sync_required: v.pipe(
          v.boolean(),
          v.description(
            'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
          ),
        ),
        changed: v.array(ItemSchema),
        removed: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              revision: v.pipe(v.number(), v.integer()),
              revision_changed_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unix UTC timestamp in seconds of the winning journal revision.'),
              ),
              reason: v.pipe(
                v.picklist(['deleted', 'purged', 'out_of_scope']),
                v.description(
                  'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemAllTags = os
  .route({
    method: 'GET',
    path: '/item/allTags',
    summary: 'Get the distinct item tags the caller can read',
    successDescription: 'Tag list',
  })
  .output(v.array(v.string()))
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
    v.partial(
      v.object({
        error: v.boolean(),
        message: v.string(),
        item_id: v.pipe(v.number(), v.integer()),
        revision: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Revision of the item after the update'),
        ),
        revision_changed_at: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
          ),
        ),
      }),
    ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      revision: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 4294967295 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(4294967295),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        error: v.boolean(),
        message: v.string(),
        item_id: v.pipe(v.number(), v.integer()),
        revision: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Deletion revision exposed by item/changes'),
        ),
        revision_changed_at: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Unix UTC timestamp paired with the deletion revision'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
