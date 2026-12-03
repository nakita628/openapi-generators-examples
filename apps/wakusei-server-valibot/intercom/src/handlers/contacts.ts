import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BannerDismissSchema,
  BannerListSchema,
  BulkCreateContactsRequestSchema,
  BulkDeleteContactsRequestSchema,
  BulkUpdateContactsRequestSchema,
  CompanySchema,
  ContactActivityListSchema,
  ContactArchivedSchema,
  ContactAttachedCompaniesSchema,
  ContactBlockedSchema,
  ContactDeletedSchema,
  ContactListSchema,
  ContactSchema,
  ContactSegmentsSchema,
  ContactUnarchivedSchema,
  ContactsBulkJobSchema,
  CreateContactRequestSchema,
  DeletedContactListSchema,
  MergeHistoryListSchema,
  MergePreviewRequestSchema,
  MergePreviewResponseSchema,
  MultipleFilterSearchRequestSchema,
  NoteListSchema,
  NoteSchema,
  SingleFilterSearchRequestSchema,
  StartingAfterPagingSchema,
  SubscriptionTypeListSchema,
  SubscriptionTypeSchema,
  TagListSchema,
  TagSchema,
} from '../components'

export const getContactsContactIdCompanies = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}/companies',
    tags: ['Contacts', 'Companies'],
    summary: 'List attached companies for contact',
    description: 'You can fetch a list of companies that are associated to a contact.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      contact_id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 60 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(60),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.metadata({ examples: ['desc'] })),
      ),
    }),
  )
  .output(ContactAttachedCompaniesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdCompanies = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/companies',
    tags: ['Companies', 'Contacts'],
    summary: 'Attach a Contact to a Company',
    description:
      'You can attach a company to a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(
    v.object({
      contact_id: v.string(),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the company which is given by Intercom'),
        v.metadata({ examples: ['58a430d35458202d41b1e65b'] }),
      ),
    }),
  )
  .output(CompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsContactIdCompaniesCompanyId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{contact_id}/companies/{company_id}',
    tags: ['Companies', 'Contacts'],
    summary: 'Detach a contact from a company',
    description:
      'You can detach a company from a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(v.object({ contact_id: v.string(), company_id: v.string() }))
  .output(CompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIdNotes = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}/notes',
    tags: ['Notes', 'Contacts'],
    summary: 'List all notes',
    description:
      'You can fetch a list of notes that are associated to a contact.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      contact_id: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      order: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(NoteListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdNotes = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/notes',
    tags: ['Notes', 'Contacts'],
    summary: 'Create a note',
    description:
      'You can add a note to a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      contact_id: v.string(),
      body: v.pipe(
        v.string(),
        v.description('The text of the note.'),
        v.metadata({ examples: ['New note'] }),
      ),
      admin_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of a given admin.'),
          v.metadata({ examples: ['123'] }),
        ),
      ),
    }),
  )
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIdSegments = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}/segments',
    tags: ['Contacts', 'Segments'],
    summary: 'List attached segments for contact',
    description:
      'You can fetch a list of segments that are associated to a contact.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ contact_id: v.string() }))
  .output(ContactSegmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}/subscriptions',
    tags: ['Contacts', 'Subscription Types'],
    summary: 'List subscriptions for a contact',
    description:
      "You can fetch a list of subscription types that are attached to a contact. These can be subscriptions that a user has 'opted-in' to or has 'opted-out' from, depending on the subscription type.\nThis will return a list of Subscription Type objects that the contact is associated with.\n\nThe data property will show a combined list of:\n\n  1.Opt-out subscription types that the user has opted-out from.\n  2.Opt-in subscription types that the user has opted-in to receiving.\n\n**Note:** This endpoint only returns subscriptions where the contact has explicitly configured their preference. Subscriptions that are in the default state — where the contact has not made an explicit opt-in or opt-out choice — are not included in the response.\n",
    successDescription: 'Successful',
  })
  .input(v.object({ contact_id: v.string() }))
  .output(SubscriptionTypeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/subscriptions',
    tags: ['Subscription Types', 'Contacts'],
    summary: 'Add subscription to a contact',
    description:
      'You can add a specific subscription to a contact. In Intercom, we have two different subscription types based on user consent - opt-out and opt-in:\n\n  1.Attaching a contact to an opt-out subscription type will opt that user out from receiving messages related to that subscription type.\n\n  2.Attaching a contact to an opt-in subscription type will opt that user in to receiving messages related to that subscription type.\n\nThis will return a subscription type model for the subscription type that was added to the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(
    v.object({
      contact_id: v.string(),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the subscription which is given by Intercom'),
        v.metadata({ examples: ['37846'] }),
      ),
      consent_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
          ),
          v.metadata({ examples: ['opt_in'] }),
        ),
      ),
    }),
  )
  .output(SubscriptionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsContactIdSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{contact_id}/subscriptions/{subscription_id}',
    tags: ['Subscription Types', 'Contacts'],
    summary: 'Remove subscription from a contact',
    description:
      'You can remove a specific subscription from a contact. This will\nreturn a subscription type model for the subscription type that was removed\nfrom the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(v.object({ contact_id: v.string(), subscription_id: v.string() }))
  .output(SubscriptionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIdTags = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}/tags',
    tags: ['Contacts', 'Tags'],
    summary: 'List tags attached to a contact',
    description: 'You can fetch a list of all tags that are attached to a specific contact.',
    successDescription: 'successful',
  })
  .input(v.object({ contact_id: v.string() }))
  .output(TagListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdTags = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/tags',
    tags: ['Tags', 'Contacts'],
    summary: 'Add tag to a contact',
    description:
      'You can tag a specific contact. This will return a tag object for\nthe tag that was added to the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      contact_id: v.string(),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the tag which is given by Intercom'),
        v.metadata({ examples: ['7522907'] }),
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsContactIdTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{contact_id}/tags/{tag_id}',
    tags: ['Tags', 'Contacts'],
    summary: 'Remove tag from a contact',
    description:
      'You can remove tag from a specific contact. This will return a\ntag object for the tag that was removed from the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ contact_id: v.string(), tag_id: v.string() }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsDeleted = os
  .route({
    method: 'GET',
    path: '/contacts/deleted',
    tags: ['Contacts'],
    summary: 'List deleted contacts',
    description:
      'Fetch a paginated list of the contacts in your workspace that are no longer active,\nso you can recover ones whose `id`, `email`, or `external_id` you no longer have and\nthen permanently delete them. Each entry carries a `status` describing why the contact\nis inactive: `archived`, `blocked`, `merged`, `pending_deletion`, or `permanently_deleted`.\n`merged_into_id` is present only when `status` is `merged`, and `external_id` and `email`\nare `null` for `permanently_deleted` contacts.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      escape_identity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(DeletedContactListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactId = os
  .route({
    method: 'GET',
    path: '/contacts/{contact_id}',
    tags: ['Contacts'],
    summary: 'Get a contact',
    description:
      'You can fetch the details of a single contact.\n\n{% admonition type="info" name="Merged contacts return 410 Gone" %}\n  If a contact has been merged into another contact via the Merge endpoint (`POST /contacts/merge`), requesting it by its original ID will return **HTTP 410 Gone** with a `Link` header pointing to the canonical (merged-into) contact.\n\n  **Response headers:**\n  ```\n  Link: </contacts/{canonical_id}>; rel="canonical"\n  ```\n\n  **Response body:**\n  ```json\n  {\n    "type": "error.list",\n    "errors": [{ "code": "contact_merged", "message": "This contact has been merged. See the \'Link\' header for the canonical contact." }]\n  }\n  ```\n\n  The `Link` header contains the path to the final merge target, resolving multi-hop merge chains (up to 3 hops).\n{% /admonition %}\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      contact_id: v.string(),
      include_merge_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      escape_identity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsContactId = os
  .route({
    method: 'PUT',
    path: '/contacts/{contact_id}',
    tags: ['Contacts', 'Custom Object Instances'],
    summary: 'Update a contact',
    description:
      'You can update an existing contact (ie. user or lead).\n\n{% admonition type="info" %}\n  This endpoint handles both **contact updates** and **custom object associations**.\n\n  See _`update a contact with an association to a custom object instance`_ in the request/response examples to see the custom object association format.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      contact_id: v.string(),
      include_merge_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsContactId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{contact_id}',
    tags: ['Contacts'],
    summary: 'Delete a contact',
    description:
      'You can delete a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ contact_id: v.string() }))
  .output(ContactDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsMerge = os
  .route({
    method: 'POST',
    path: '/contacts/merge',
    tags: ['Contacts'],
    summary: 'Merge a lead and a user',
    description:
      'You can merge a contact with a `role` of `lead` into a contact with a `role` of `user`.\n\n{% admonition type="warning" name="Merged contacts are not retrievable via the API" %}\n  Once a merge is completed, the source contact (`from`) is permanently removed from the active contact list. This means:\n  - **GET /contacts/{id}** — Requesting the source contact by its original ID returns `410 Gone` with a `Link` header pointing to the contact it was merged into. See [Get a contact](/docs/references/rest-api/api.intercom.io/contacts/showcontact).\n  - **POST /contacts/search** — The source contact will not appear in search results, including queries filtered by `updated_at`.\n  - **GET /contacts** — The source contact will not appear in list results.\n\n  Only the target contact (`into`) remains accessible. If your application stores contact IDs, update them to use the target contact\'s ID after a merge.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      include_merge_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact to merge away from. Must be a lead.'),
        v.metadata({ examples: ['5d70dd30de4efd54f42fd526'] }),
      ),
      into: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact to merge into. Must be a user.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
      ),
      skip_duplicate_validation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsMergePreview = os
  .route({
    method: 'POST',
    path: '/contacts/merge/preview',
    tags: ['Contacts'],
    summary: 'Preview a contact merge',
    description:
      "Preview the result of merging one contact into another without applying the merge. This is a read-only dry run: it reports whether the merge is allowed and, if so, exactly what would change, **without modifying any data**.\n\nSend the same `from` and `into` contact IDs you would pass to [Merge two contacts](/docs/references/rest-api/api.intercom.io/contacts/mergecontact). You can merge a contact with a `role` of `lead` into a contact with a `role` of `user`. You can optionally pass `custom_attribute_names` to include specific custom attributes in the previewed attribute changes.\n\n- When `allowed` is `true`, the response contains a `summary`: every attribute change (with the resulting value on the surviving contact) and, for each object type, two counts — `from`, how many are on the source contact and would move to the destination, and `into`, how many the destination already has. Counts are reported for conversations, tickets, phone calls, notes, and tags. `conversations` counts non-ticket conversations only; tickets are reported separately under `tickets`, and `phone_calls` is present only for phone-channel merges.\n- When `allowed` is `false`, the response contains `reasons`. Each reason has a stable `code` you can branch on and a human-readable `message` you can display.\n\n{% admonition type=\"warning\" name=\"Previewing non-duplicate contacts\" %}\nBy default a merge requires the two contacts to share an identifier (email or phone). Set `skip_duplicate_validation` to `true` to preview a merge of contacts that don't, the same rule the merge endpoint enforces.\n{% /admonition %}\n\nWhen `allowed` is `false`, `reasons[].code` is one of:\n\n| code | meaning |\n| --- | --- |\n| `source_same_as_target` | The source contact (`from`) and the destination contact (`into`) are the same contact. A contact can't be merged into itself. |\n| `invalid_merge_role_pair` | The `from`/`into` roles aren't mergeable. `into` must be a user. |\n| `no_shared_identifier` | The contacts share no email or phone. The source's phone also counts as shared when it matches the destination's WhatsApp number. Set `skip_duplicate_validation` to preview anyway. |\n| `facebook_user` | Facebook contacts can't be merged. |\n| `external_lead_channel_not_allowed` | The source is an external-channel lead that isn't eligible for merging. |\n| `mailing_list` | Contacts created from a mailing list can't be merged. |\n| `whatsapp_data_cannot_be_merged` | The WhatsApp number on the source contact can't be reassigned to the destination. |\n| `telegram_data_cannot_be_merged` | The Telegram sender on the source contact can't be reassigned to the destination. |\n| `ms_teams_data_cannot_be_merged` | The destination contact already has a Microsoft Teams sender for the same team as the source contact, so the source's sender can't be reassigned to it. |\n| `phone_data_cannot_be_merged` | The phone data on the source contact can't be reassigned to the destination. |\n\nRequires the `read_write_users` OAuth scope.\n",
    successDescription: 'successful',
  })
  .input(MergePreviewRequestSchema)
  .output(MergePreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsSearch = os
  .route({
    method: 'POST',
    path: '/contacts/search',
    tags: ['Contacts'],
    summary: 'Search contacts',
    description:
      'You can search for multiple contacts by the value of their attributes in order to fetch exactly who you want.\n\nTo search for contacts, you need to send a `POST` request to `https://api.intercom.io/contacts/search`.\n\nThis will accept a query object in the body which will define your filters in order to search for contacts.\n\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `50` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n### Merged Contacts\n\nContacts that have been merged (via POST /contacts/merge) are excluded from search results. If a contact was recently merged into another, it will no longer appear in queries filtered by `updated_at` or any other field. Only the target contact from the merge remains searchable.\n\n### Contact Creation Delay\n\nIf a contact has recently been created, there is a possibility that it will not yet be available when searching. This means that it may not appear in the response. This delay can take a few minutes. If you need to be instantly notified it is recommended to use webhooks and iterate to see if they match your search filters.\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple\'s there can be:\n* There\'s a limit of max 2 nested filters\n* There\'s a limit of max 15 filters for each AND or OR group\n* There\'s a limit of max 15 values in an `IN` or `NIN` array\n* `pagination.per_page` must be between 1 and 150\n\n### Searching for Timestamp Fields\n\nStandard timestamp fields and Date custom attributes behave differently.\n\n**Standard timestamp fields** (`created_at`, `updated_at`, `last_seen_at` etc.) are filtered on the exact second, in UTC. `=` matches only Contacts whose value is that exact second, and `>`, `<`, `>=` and `<=` compare against the exact instant you pass - the value is not rounded or truncated. These fields report a type of `datetime` on the Data Attributes endpoint. Note that `!=` also matches Contacts with no value set for the field.\n\n**Date custom attributes** are matched by calendar day, and the day boundary is always UTC regardless of your workspace\'s timezone. `=` matches the whole UTC day, `>` matches from the start of the *next* UTC day, and `<` matches everything before the start of that day. The `!=`, `>=`, `<=`, `IN` and `NIN` operators are not supported on these fields and return an error.\n\n**Example.** Searching for `created_at` greater than `1577869200` (January 1st, 2020 9:00 AM UTC) returns Contacts created after that exact instant. Passing the same value for a Date custom attribute truncates it to `1577836800` (January 1st, 2020 12:00 AM UTC), so those results begin from January 2nd, 2020 12:00 AM UTC.\n\nOnly search queries behave this way. Responses always carry the full UNIX timestamp, and sorting uses the full value.\n\n### Accepted Fields\n\nMost key listed as part of the Contacts Model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`).\n\n| Field                              | Type                           |\n| ---------------------------------- | ------------------------------ |\n| id                                 | String                         |\n| role                               | String<br>Accepts user or lead; contact is treated as lead |\n| name                               | String                         |\n| avatar                             | String                         |\n| owner_id                           | Integer                        |\n| email                              | String                         |\n| email_domain                       | String                         |\n| phone                              | String                         |\n| external_id                        | String                         |\n| created_at                         | Datetime (Unix timestamp in seconds) |\n| signed_up_at                       | Datetime (Unix timestamp in seconds) |\n| updated_at                         | Datetime (Unix timestamp in seconds) |\n| last_seen_at                       | Datetime (Unix timestamp in seconds) |\n| last_contacted_at                  | Datetime (Unix timestamp in seconds) |\n| last_replied_at                    | Datetime (Unix timestamp in seconds) |\n| last_email_opened_at               | Datetime (Unix timestamp in seconds) |\n| last_email_clicked_at              | Datetime (Unix timestamp in seconds) |\n| language_override                  | String                         |\n| browser                            | String                         |\n| browser_version                    | String                         |\n| browser_language                   | String                         |\n| os                                 | String                         |\n| location.country                   | String                         |\n| location.region                    | String                         |\n| location.city                      | String                         |\n| unsubscribed_from_emails           | Boolean                        |\n| marked_email_as_spam               | Boolean                        |\n| has_hard_bounced                   | Boolean                        |\n| phone_country                      | String                         |\n| slack_email                        | String                         |\n| fin_qualification_status           | String                         |\n| whatsapp_number                    | String<br>Only on workspaces with the WhatsApp integration |\n| ios_last_seen_at                   | Datetime (Unix timestamp in seconds) |\n| ios_app_version                    | String                         |\n| ios_device                         | String                         |\n| ios_os_version                     | String                         |\n| ios_app_name                       | String                         |\n| ios_sdk_version                    | String                         |\n| android_last_seen_at               | Datetime (Unix timestamp in seconds) |\n| android_app_version                | String                         |\n| android_device                     | String                         |\n| android_os_version                 | String                         |\n| android_app_name                   | String                         |\n| android_sdk_version                | String                         |\n| enabled_push_messaging             | Boolean                        |\n| segment_id                         | String                         |\n| tag_id                             | String                         |\n| custom_attributes.{attribute_name} | Matches the attribute\'s own type<br>(String, Integer, Float, Boolean or Date) |\n\nThe `ios_*` fields other than `ios_app_name` are searchable only once your workspace has been set up for the Intercom iOS SDK or has received a request from it, and the `android_*` fields other than `android_app_name` only once the same is true for the Android SDK. `enabled_push_messaging` needs either. Until then, they return an `invalid_field` error.\n\n### Accepted Operators\n\n{% admonition type="warning" name="Operators not supported on Date custom attributes" %}\n  Date custom attributes do not support the `!=`, `>=`, or `<=` operators. Using them returns a `422` error. Standard timestamp fields (`created_at`, `updated_at` etc.) do support these operators, and are filtered on the exact second.\n{% /admonition %}\n\nThe table below shows the operators you can use to define how you want to search for the value. The operator should be put in as a string (`"="`). Which operators are valid depends on the field\'s type - see the "Valid Types" column below. Searching by `tag_id` or `segment_id` supports only the `=` and `!=` operators, with a single ID string as the value.\n\nA `null` value is accepted only with `=` (matches Contacts with no value set) and `!=` (matches Contacts with any value set). An array value is accepted only with `IN` and `NIN`. String values must be shorter than 256 characters.\n\n| Operator | Valid Types                        | Description                                                            |\n| :------- | :---------------------------------- | :----------------------------------------------------------------------|\n| =        | All                                  | Equals                                                                  |\n| !=       | All except Date                      | Doesn\'t Equal<br>Also matches Contacts with no value set                |\n| IN       | All except Date, Datetime, tag_id and segment_id | In<br>Shortcut for `OR` queries<br>Values must be in Array              |\n| NIN      | All except Date, Datetime, tag_id and segment_id | Not In<br>Shortcut for `OR !` queries<br>Values must be in Array        |\n| >        | Integer<br>Float<br>Datetime<br>Date | Greater than<br>On Date custom attributes, matches from the start of the next day |\n| <        | Integer<br>Float<br>Datetime<br>Date | Lower than<br>On Date custom attributes, matches before the start of the day |\n| >=       | Integer<br>Float<br>Datetime         | Greater than or equal to<br>Not supported on Date custom attributes    |\n| <=       | Integer<br>Float<br>Datetime         | Lower than or equal to<br>Not supported on Date custom attributes      |\n| ~        | String                               | Contains                                                                |\n| !~       | String                               | Doesn\'t Contain                                                         |\n| ^        | String                               | Starts With                                                             |\n| $        | String                               | Ends With                                                               |\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      include_merge_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      escape_identity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
      pagination: v.optional(StartingAfterPagingSchema),
      sort: v.optional(
        v.pipe(
          v.object({
            field: v.optional(
              v.pipe(
                v.string(),
                v.description('The field to sort the results on.'),
                v.metadata({ examples: ['created_at'] }),
              ),
            ),
            order: v.pipe(
              v.optional(v.picklist(['ascending', 'descending']), 'descending'),
              v.description(
                'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
              ),
              v.metadata({ examples: ['descending'] }),
            ),
          }),
          v.description('An optional object to sort the results by.'),
        ),
      ),
    }),
  )
  .output(ContactListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsActivities = os
  .route({
    method: 'GET',
    path: '/contacts/activities',
    tags: ['Contacts'],
    summary: 'List all contact activities',
    description:
      'You can fetch a list of contact activity events for your workspace, such as when contacts are created, role updated, merged, or deleted. Events are returned oldest first.\n\nIf the activity store can\'t be read, this endpoint returns `200` with an empty `data` array and no `pages.next`, the same response as when there are no new events.\n\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `50` results per page, with a maximum of `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      starting_after: v.optional(v.string()),
    }),
  )
  .output(ContactActivityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContacts = os
  .route({
    method: 'GET',
    path: '/contacts',
    tags: ['Contacts'],
    summary: 'List all contacts',
    description:
      'You can fetch a list of all contacts (ie. users or leads) in your workspace.\n{% admonition type="info" name="Merged contacts" %}\n  Contacts that have been merged (via POST /contacts/merge) will not appear in list results. Only the target contact from the merge remains accessible.\n{% /admonition %}\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `10` results per page, with a maximum of `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      include_merge_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      escape_identity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      starting_after: v.optional(v.string()),
    }),
  )
  .output(ContactListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({
    method: 'POST',
    path: '/contacts',
    tags: ['Contacts'],
    summary: 'Create contact',
    description:
      'You can create a new contact (ie. user or lead).\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(CreateContactRequestSchema)
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsFindByExternalIdExternalId = os
  .route({
    method: 'GET',
    path: '/contacts/find_by_external_id/{external_id}',
    tags: ['Contacts'],
    summary: 'Get a contact by External ID',
    description:
      'You can fetch the details of a single contact by external ID. Note that this endpoint only supports users and not leads.\n\n{% admonition type="info" name="Merged contacts return 410 Gone" %}\n  If the contact with this external ID has been merged into another contact, the API returns **HTTP 410 Gone** with a `Link` header pointing to the canonical (merged-into) contact. See `GET /contacts/{id}` for details on the response format.\n{% /admonition %}\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      external_id: v.string(),
      include_merge_history: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      escape_identity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdArchive = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/archive',
    tags: ['Contacts'],
    summary: 'Archive contact',
    description:
      'You can archive a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ contact_id: v.string() }))
  .output(ContactArchivedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdUnarchive = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/unarchive',
    tags: ['Contacts'],
    summary: 'Unarchive contact',
    description:
      'You can unarchive a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ contact_id: v.string() }))
  .output(ContactUnarchivedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsIdBanners = os
  .route({
    method: 'GET',
    path: '/contacts/{id}/banners',
    tags: ['Banners', 'Contacts'],
    summary: 'List banners for a contact',
    description:
      'Returns the banners a contact currently matches, so you can display them on\nsurfaces outside the Messenger (native mobile apps, kiosks, embedded tools).\n\nEach banner in the response includes a `view_id`. Use it to record a dismissal\nwith the dismiss endpoint. A returned banner is treated as shown: requesting\nthis endpoint records an impression for each banner returned, so call it at the\npoint you are about to display the banners, not speculatively.\n\nRequires the `read_write_users` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.string() }))
  .output(BannerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsIdBannersViewIdDismiss = os
  .route({
    method: 'POST',
    path: '/contacts/{id}/banners/{view_id}/dismiss',
    tags: ['Banners', 'Contacts'],
    summary: 'Dismiss a banner for a contact',
    description:
      'Records that a contact has dismissed a banner. Dismissals are shared across\nsurfaces, so a banner dismissed through this endpoint will also stop appearing\nin the web Messenger for that contact, and vice versa.\n\nThe request is idempotent: dismissing an already-dismissed banner succeeds and\nreturns the same response.\n\nRequires the `read_write_users` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.string(), view_id: v.string() }))
  .output(BannerDismissSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIdBlock = os
  .route({
    method: 'POST',
    path: '/contacts/{contact_id}/block',
    tags: ['Contacts'],
    summary: 'Block contact',
    description:
      'Block a single contact.<br>**Note:** conversations of the contact will also be archived during the process.<br>More details in [FAQ How do I block Inbox spam?](https://www.intercom.com/help/en/articles/8838656-inbox-faqs)\n\nRequires the `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ contact_id: v.string() }))
  .output(ContactBlockedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsIdMergeHistories = os
  .route({
    method: 'GET',
    path: '/contacts/{id}/merge_histories',
    tags: ['Contacts'],
    summary: 'Get contact merge history',
    description:
      'Retrieve the paginated list of contacts that have been merged into a given contact.\n\nOnly available for contacts with a `user` role. Returns a `404` if the contact is not found or has a `lead` role.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.string(),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      order: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(MergeHistoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsBulk = os
  .route({
    method: 'POST',
    path: '/contacts/bulk',
    tags: ['Contacts'],
    summary: 'Bulk create contacts',
    description:
      'You can bulk create contacts by submitting an array of contact objects. This is a **strict create** and never updates an existing contact.\n\nThe endpoint creates an async job that processes the items in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\nOnly the fields listed in the request schema below can be set. Any other fields in a contact object are ignored.\n\n{% admonition type="info" name="Handling existing contacts" %}\n  If a contact already exists with the given `external_id` or `email` (including an archived contact), that item is rejected and the job\'s `state` ends as `completed_with_errors`. New contacts in the same request are still created. The job `state` from `GET /contacts/bulk/{id}` is the signal that one or more items were rejected.\n\n  Created contacts aren\'t returned with IDs in the response. Look them up afterwards with [Get a contact by External ID](/docs/references/rest-api/api.intercom.io/contacts/showcontactbyexternalid) or [Search contacts](/docs/references/rest-api/api.intercom.io/contacts/searchcontacts).\n{% /admonition %}\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 100 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n  - Tag application is best-effort and processed asynchronously: unknown tag IDs are skipped, and per-tag results are not returned in the job status.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(BulkCreateContactsRequestSchema)
  .output(ContactsBulkJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsBulk = os
  .route({
    method: 'PUT',
    path: '/contacts/bulk',
    tags: ['Contacts'],
    summary: 'Bulk update contacts',
    description:
      'You can bulk update contacts by submitting an array of contact objects with the fields to update. Each contact must include an `id` field identifying the contact to update. You can also add or remove tags on each contact by including a `tags` object.\n\nOnly the fields listed in the request schema below can be set. Any other fields in a contact object are ignored.\n\nThe endpoint creates an async job that processes the updates in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 100 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n  - Tag application is best-effort and processed asynchronously: unknown tag IDs are skipped, and per-tag results are not returned in the job status.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(BulkUpdateContactsRequestSchema)
  .output(ContactsBulkJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsBulkDelete = os
  .route({
    method: 'POST',
    path: '/contacts/bulk/delete',
    tags: ['Contacts'],
    summary: 'Bulk delete contacts',
    description:
      'You can delete contacts in bulk by submitting an array of contact `id`s.\n\nThe endpoint creates an async job that processes the deletes in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\n{% admonition type="warning" name="Permanent deletion" %}\n  A contact that doesn\'t exist, or can\'t be deleted, fails that item and the job\'s `state` ends as `completed_with_errors` (visible via `GET /contacts/bulk/{id}`) without failing the rest of the batch.\n{% /admonition %}\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 1,000 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(BulkDeleteContactsRequestSchema)
  .output(ContactsBulkJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsBulkId = os
  .route({
    method: 'GET',
    path: '/contacts/bulk/{id}',
    tags: ['Contacts'],
    summary: 'Get a bulk update job',
    description:
      'You can check the status of a bulk contact update job. The `state` field indicates the overall job progress: `running`, `completed`, or `completed_with_errors`.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .output(ContactsBulkJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
