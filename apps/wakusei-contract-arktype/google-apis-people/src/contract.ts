import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AddressSchema,
  AgeRangeTypeSchema,
  BatchCreateContactsResponseSchema,
  BatchGetContactGroupsResponseSchema,
  BatchUpdateContactsResponseSchema,
  BiographySchema,
  BirthdaySchema,
  BraggingRightsSchema,
  CalendarUrlSchema,
  ClientDataSchema,
  ContactGroupSchema,
  ContactToCreateSchema,
  CoverPhotoSchema,
  DeleteContactPhotoResponseSchema,
  EmailAddressSchema,
  EmptySchema,
  EventSchema,
  ExternalIdSchema,
  FileAsSchema,
  GenderSchema,
  GetPeopleResponseSchema,
  ImClientSchema,
  InterestSchema,
  ListConnectionsResponseSchema,
  ListContactGroupsResponseSchema,
  ListDirectoryPeopleResponseSchema,
  ListOtherContactsResponseSchema,
  LocaleSchema,
  LocationSchema,
  MembershipSchema,
  MiscKeywordSchema,
  ModifyContactGroupMembersResponseSchema,
  NameSchema,
  NicknameSchema,
  OccupationSchema,
  OrganizationSchema,
  PersonMetadataSchema,
  PersonSchema,
  PhoneNumberSchema,
  PhotoSchema,
  RelationSchema,
  RelationshipInterestSchema,
  RelationshipStatusSchema,
  ResidenceSchema,
  SearchDirectoryPeopleResponseSchema,
  SearchResponseSchema,
  SipAddressSchema,
  SkillSchema,
  TaglineSchema,
  UpdateContactPhotoResponseSchema,
  UrlSchema,
  UserDefinedSchema,
} from './components'

export const contract = {
  getV1ContactGroups: oc
    .route({
      method: 'GET',
      path: '/v1/contactGroups',
      tags: ['contactGroups'],
      description:
        'List all contact groups owned by the authenticated user. Members of the contact groups are not populated.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'groupFields?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'syncToken?': type('string'),
      }),
    )
    .output(ListContactGroupsResponseSchema),
  postV1ContactGroups: oc
    .route({
      method: 'POST',
      path: '/v1/contactGroups',
      tags: ['contactGroups'],
      description:
        'Create a new contact group owned by the authenticated user. Created contact group names must be unique to the users contact groups. Attempting to create a group with a duplicate name will return a HTTP 409 error. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contactGroup?': ContactGroupSchema,
        'readGroupFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * metadata * name',
        ),
      }),
    )
    .output(ContactGroupSchema),
  getV1ContactGroupsBatchGet: oc
    .route({
      method: 'GET',
      path: '/v1/contactGroups:batchGet',
      tags: ['contactGroups'],
      description:
        'Get a list of contact groups owned by the authenticated user by specifying a list of contact group resource names.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'groupFields?': type('string'),
        'maxMembers?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resourceNames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(BatchGetContactGroupsResponseSchema),
  getV1OtherContacts: oc
    .route({
      method: 'GET',
      path: '/v1/otherContacts',
      tags: ['otherContacts'],
      description:
        'List all "Other contacts", that is contacts that are not in a contact group. "Other contacts" are typically auto created contacts from interactions. Sync tokens expire 7 days after the full sync. A request with an expired sync token will get an error with an [google.rpc.ErrorInfo](https://cloud.google.com/apis/design/errors#error_info) with reason "EXPIRED_SYNC_TOKEN". In the case of such an error clients should make a full sync request without a `sync_token`. The first page of a full sync request has an additional quota. If the quota is exceeded, a 429 error will be returned. This quota is fixed and can not be increased. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the user\'s other contacts that have changed](/people/v1/other-contacts#list_the_users_other_contacts_that_have_changed).',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'readMask?': type('string'),
        'requestSyncToken?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
        'syncToken?': type('string'),
      }),
    )
    .output(ListOtherContactsResponseSchema),
  getV1OtherContactsSearch: oc
    .route({
      method: 'GET',
      path: '/v1/otherContacts:search',
      tags: ['otherContacts'],
      description:
        "Provides a list of contacts in the authenticated user's other contacts that matches the search query. The query matches on a contact's `names`, `emailAddresses`, and `phoneNumbers` fields that are from the OTHER_CONTACT source. **IMPORTANT**: Before searching, clients should send a warmup request with an empty query to update the cache. See https://developers.google.com/people/v1/other-contacts#search_the_users_other_contacts",
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': type('string'),
        'readMask?': type('string'),
      }),
    )
    .output(SearchResponseSchema),
  postV1PeopleBatchCreateContacts: oc
    .route({
      method: 'POST',
      path: '/v1/people:batchCreateContacts',
      tags: ['people'],
      description:
        'Create a batch of new contacts and return the PersonResponses for the newly Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contacts?': type(ContactToCreateSchema)
          .array()
          .describe(
            'Required. The contact to create. Allows up to 200 contacts in a single request.',
          ),
        'readMask?': type('string').describe(
          'Required. A field mask to restrict which fields on each person are returned in the response. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return in the post mutate read. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
      }),
    )
    .output(BatchCreateContactsResponseSchema),
  postV1PeopleBatchDeleteContacts: oc
    .route({
      method: 'POST',
      path: '/v1/people:batchDeleteContacts',
      tags: ['people'],
      description:
        'Delete a batch of contacts. Any non-contact data will not be deleted. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'resourceNames?': type('string[]').describe(
          "Required. The resource names of the contact to delete. It's repeatable. Allows up to 500 resource names in a single request.",
        ),
      }),
    )
    .output(EmptySchema),
  getV1PeopleBatchGet: oc
    .route({
      method: 'GET',
      path: '/v1/people:batchGet',
      tags: ['people'],
      description:
        "Provides information about a list of specific people by specifying a list of requested resource names. Use `people/me` to indicate the authenticated user. The request returns a 400 error if 'personFields' is not specified.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'personFields?': type('string'),
        'requestMask.includeField?': type('string'),
        'resourceNames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
      }),
    )
    .output(GetPeopleResponseSchema),
  postV1PeopleBatchUpdateContacts: oc
    .route({
      method: 'POST',
      path: '/v1/people:batchUpdateContacts',
      tags: ['people'],
      description:
        'Update a batch of contacts and return a map of resource names to PersonResponses for the updated contacts. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contacts?': type({ '[string]': PersonSchema }).describe(
          'Required. A map of resource names to the person data to be updated. Allows up to 200 contacts in a single request.',
        ),
        'readMask?': type('string').describe(
          'Required. A field mask to restrict which fields on each person are returned. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
        'updateMask?': type('string').describe(
          'Required. A field mask to restrict which fields on the person are updated. Multiple fields can be specified by separating them with commas. All specified fields will be replaced, or cleared if left empty for each person. Valid values are: * addresses * biographies * birthdays * calendarUrls * clientData * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * relations * sipAddresses * urls * userDefined',
        ),
      }),
    )
    .output(BatchUpdateContactsResponseSchema),
  postV1PeopleCreateContact: oc
    .route({
      method: 'POST',
      path: '/v1/people:createContact',
      tags: ['people'],
      description:
        'Create a new contact and return the person resource for that contact. The request returns a 400 error if more than one field is specified on a field that is a singleton for contact sources: * biographies * birthdays * genders * names Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'personFields?': type('string'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
        'addresses?': type(AddressSchema).array().describe("The person's street addresses."),
        'ageRange?': type(
          "'AGE_RANGE_UNSPECIFIED' | 'LESS_THAN_EIGHTEEN' | 'EIGHTEEN_TO_TWENTY' | 'TWENTY_ONE_OR_OLDER'",
        ).describe(
          "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
        ),
        'ageRanges?': type(AgeRangeTypeSchema)
          .array()
          .describe("Output only. The person's age ranges."),
        'biographies?': type(BiographySchema)
          .array()
          .describe("The person's biographies. This field is a singleton for contact sources."),
        'birthdays?': type(BirthdaySchema)
          .array()
          .describe("The person's birthdays. This field is a singleton for contact sources."),
        'braggingRights?': type(BraggingRightsSchema)
          .array()
          .describe("**DEPRECATED**: No data will be returned The person's bragging rights."),
        'calendarUrls?': type(CalendarUrlSchema).array().describe("The person's calendar URLs."),
        'clientData?': type(ClientDataSchema).array().describe("The person's client data."),
        'coverPhotos?': type(CoverPhotoSchema)
          .array()
          .describe("Output only. The person's cover photos."),
        'emailAddresses?': type(EmailAddressSchema)
          .array()
          .describe(
            "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
          ),
        'etag?': type('string').describe(
          'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
        ),
        'events?': type(EventSchema).array().describe("The person's events."),
        'externalIds?': type(ExternalIdSchema).array().describe("The person's external IDs."),
        'fileAses?': type(FileAsSchema).array().describe("The person's file-ases."),
        'genders?': type(GenderSchema)
          .array()
          .describe("The person's genders. This field is a singleton for contact sources."),
        'imClients?': type(ImClientSchema)
          .array()
          .describe("The person's instant messaging clients."),
        'interests?': type(InterestSchema).array().describe("The person's interests."),
        'locales?': type(LocaleSchema).array().describe("The person's locale preferences."),
        'locations?': type(LocationSchema).array().describe("The person's locations."),
        'memberships?': type(MembershipSchema).array().describe("The person's group memberships."),
        'metadata?': PersonMetadataSchema,
        'miscKeywords?': type(MiscKeywordSchema)
          .array()
          .describe("The person's miscellaneous keywords."),
        'names?': type(NameSchema)
          .array()
          .describe("The person's names. This field is a singleton for contact sources."),
        'nicknames?': type(NicknameSchema).array().describe("The person's nicknames."),
        'occupations?': type(OccupationSchema).array().describe("The person's occupations."),
        'organizations?': type(OrganizationSchema)
          .array()
          .describe("The person's past or current organizations."),
        'phoneNumbers?': type(PhoneNumberSchema)
          .array()
          .describe(
            "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
          ),
        'photos?': type(PhotoSchema).array().describe("Output only. The person's photos."),
        'relations?': type(RelationSchema).array().describe("The person's relations."),
        'relationshipInterests?': type(RelationshipInterestSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
          ),
        'relationshipStatuses?': type(RelationshipStatusSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
          ),
        'residences?': type(ResidenceSchema)
          .array()
          .describe(
            "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
          ),
        'resourceName?': type('string').describe(
          'The resource name for the person, assigned by the server. An ASCII string in the form of `people/{person_id}`.',
        ),
        'sipAddresses?': type(SipAddressSchema).array().describe("The person's SIP addresses."),
        'skills?': type(SkillSchema).array().describe("The person's skills."),
        'taglines?': type(TaglineSchema)
          .array()
          .describe("Output only. **DEPRECATED**: No data will be returned The person's taglines."),
        'urls?': type(UrlSchema).array().describe("The person's associated URLs."),
        'userDefined?': type(UserDefinedSchema).array().describe("The person's user defined data."),
      }),
    )
    .output(PersonSchema),
  getV1PeopleListDirectoryPeople: oc
    .route({
      method: 'GET',
      path: '/v1/people:listDirectoryPeople',
      tags: ['people'],
      description:
        "Provides a list of domain profiles and domain contacts in the authenticated user's domain directory. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the directory people that have changed](/people/v1/directory#list_the_directory_people_that_have_changed).",
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'mergeSources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT'",
          ).array(),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'readMask?': type('string'),
        'requestSyncToken?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'DIRECTORY_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE'",
          ).array(),
        ),
        'syncToken?': type('string'),
      }),
    )
    .output(ListDirectoryPeopleResponseSchema),
  getV1PeopleSearchContacts: oc
    .route({
      method: 'GET',
      path: '/v1/people:searchContacts',
      tags: ['people'],
      description:
        "Provides a list of contacts in the authenticated user's grouped contacts that matches the search query. The query matches on a contact's `names`, `nickNames`, `emailAddresses`, `phoneNumbers`, and `organizations` fields that are from the CONTACT source. **IMPORTANT**: Before searching, clients should send a warmup request with an empty query to update the cache. See https://developers.google.com/people/v1/contacts#search_the_users_contacts",
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': type('string'),
        'readMask?': type('string'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
      }),
    )
    .output(SearchResponseSchema),
  getV1PeopleSearchDirectoryPeople: oc
    .route({
      method: 'GET',
      path: '/v1/people:searchDirectoryPeople',
      tags: ['people'],
      description:
        "Provides a list of domain profiles and domain contacts in the authenticated user's domain directory that match the search query.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'mergeSources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT'",
          ).array(),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'query?': type('string'),
        'readMask?': type('string'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'DIRECTORY_SOURCE_TYPE_UNSPECIFIED' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT' | 'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE'",
          ).array(),
        ),
      }),
    )
    .output(SearchDirectoryPeopleResponseSchema),
  getV1ResourceName: oc
    .route({
      method: 'GET',
      path: '/v1/{resourceName}',
      tags: ['people'],
      description:
        "Provides information about a person by specifying a resource name. Use `people/me` to indicate the authenticated user. The request returns a 400 error if 'personFields' is not specified.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'personFields?': type('string'),
        'requestMask.includeField?': type('string'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
      }),
    )
    .output(PersonSchema),
  putV1ResourceName: oc
    .route({
      method: 'PUT',
      path: '/v1/{resourceName}',
      tags: ['contactGroups'],
      description:
        'Update the name of an existing contact group owned by the authenticated user. Updated contact group names must be unique to the users contact groups. Attempting to create a group with a duplicate name will return a HTTP 409 error. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contactGroup?': ContactGroupSchema,
        'readGroupFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * memberCount * metadata * name',
        ),
        'updateGroupFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the group are updated. Multiple fields can be specified by separating them with commas. Defaults to `name` if not set or set to empty. Updated fields are replaced. Valid values are: * clientData * name',
        ),
      }),
    )
    .output(ContactGroupSchema),
  deleteV1ResourceName: oc
    .route({
      method: 'DELETE',
      path: '/v1/{resourceName}',
      tags: ['contactGroups'],
      description:
        'Delete an existing contact group owned by the authenticated user by specifying a contact group resource name. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'deleteContacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(EmptySchema),
  getV1ResourceNameConnections: oc
    .route({
      method: 'GET',
      path: '/v1/{resourceName}/connections',
      tags: ['people'],
      description:
        'Provides a list of the authenticated user\'s contacts. Sync tokens expire 7 days after the full sync. A request with an expired sync token will get an error with an [google.rpc.ErrorInfo](https://cloud.google.com/apis/design/errors#error_info) with reason "EXPIRED_SYNC_TOKEN". In the case of such an error clients should make a full sync request without a `sync_token`. The first page of a full sync request has an additional quota. If the quota is exceeded, a 429 error will be returned. This quota is fixed and can not be increased. When the `sync_token` is specified, resources deleted since the last sync will be returned as a person with `PersonMetadata.deleted` set to true. When the `page_token` or `sync_token` is specified, all other request parameters must match the first call. Writes may have a propagation delay of several minutes for sync requests. Incremental syncs are not intended for read-after-write use cases. See example usage at [List the user\'s contacts that have changed](/people/v1/contacts#list_the_users_contacts_that_have_changed).',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'personFields?': type('string'),
        'requestMask.includeField?': type('string'),
        'requestSyncToken?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortOrder?': type(
          "'LAST_MODIFIED_ASCENDING' | 'LAST_MODIFIED_DESCENDING' | 'FIRST_NAME_ASCENDING' | 'LAST_NAME_ASCENDING'",
        ),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
        'syncToken?': type('string'),
      }),
    )
    .output(ListConnectionsResponseSchema),
  postV1ResourceNameMembersModify: oc
    .route({
      method: 'POST',
      path: '/v1/{resourceName}/members:modify',
      tags: ['contactGroups'],
      description:
        'Modify the members of a contact group owned by the authenticated user. The only system contact groups that can have members added are `contactGroups/myContacts` and `contactGroups/starred`. Other system contact groups are deprecated and can only have contacts removed.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'resourceNamesToAdd?': type('string[]').describe(
          'Optional. The resource names of the contact people to add in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
        ),
        'resourceNamesToRemove?': type('string[]').describe(
          'Optional. The resource names of the contact people to remove in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
        ),
      }),
    )
    .output(ModifyContactGroupMembersResponseSchema),
  postV1ResourceNameCopyOtherContactToMyContactsGroup: oc
    .route({
      method: 'POST',
      path: '/v1/{resourceName}:copyOtherContactToMyContactsGroup',
      tags: ['otherContacts'],
      description:
        'Copies an "Other contact" to a new contact in the user\'s "myContacts" group Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'copyMask?': type('string').describe(
          'Required. A field mask to restrict which fields are copied into the new contact. Valid values are: * emailAddresses * names * phoneNumbers',
        ),
        'readMask?': type('string').describe(
          'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to the copy mask with metadata and membership fields if not set. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
      }),
    )
    .output(PersonSchema),
  deleteV1ResourceNameDeleteContact: oc
    .route({
      method: 'DELETE',
      path: '/v1/{resourceName}:deleteContact',
      tags: ['people'],
      description:
        'Delete a contact person. Any non-contact data will not be deleted. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(EmptySchema),
  deleteV1ResourceNameDeleteContactPhoto: oc
    .route({
      method: 'DELETE',
      path: '/v1/{resourceName}:deleteContactPhoto',
      tags: ['people'],
      description:
        "Delete a contact's photo. Mutate requests for the same user should be done sequentially to avoid // lock contention.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'personFields?': type('string'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
      }),
    )
    .output(DeleteContactPhotoResponseSchema),
  patchV1ResourceNameUpdateContact: oc
    .route({
      method: 'PATCH',
      path: '/v1/{resourceName}:updateContact',
      tags: ['people'],
      description:
        'Update contact data for an existing contact person. Any non-contact data will not be modified. Any non-contact data in the person to update will be ignored. All fields specified in the `update_mask` will be replaced. The server returns a 400 error if `person.metadata.sources` is not specified for the contact to be updated or if there is no contact source. The server returns a 400 error with reason `"failedPrecondition"` if `person.metadata.sources.etag` is different than the contact\'s etag, which indicates the contact has changed since its data was read. Clients should get the latest person and merge their updates into the latest person. The server returns a 400 error if `memberships` are being updated and there are no contact group memberships specified on the person. The server returns a 400 error if more than one field is specified on a field that is a singleton for contact sources: * biographies * birthdays * genders * names Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'personFields?': type('string'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
          ).array(),
        ),
        'updatePersonFields?': type('string'),
        'addresses?': type(AddressSchema).array().describe("The person's street addresses."),
        'ageRange?': type(
          "'AGE_RANGE_UNSPECIFIED' | 'LESS_THAN_EIGHTEEN' | 'EIGHTEEN_TO_TWENTY' | 'TWENTY_ONE_OR_OLDER'",
        ).describe(
          "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
        ),
        'ageRanges?': type(AgeRangeTypeSchema)
          .array()
          .describe("Output only. The person's age ranges."),
        'biographies?': type(BiographySchema)
          .array()
          .describe("The person's biographies. This field is a singleton for contact sources."),
        'birthdays?': type(BirthdaySchema)
          .array()
          .describe("The person's birthdays. This field is a singleton for contact sources."),
        'braggingRights?': type(BraggingRightsSchema)
          .array()
          .describe("**DEPRECATED**: No data will be returned The person's bragging rights."),
        'calendarUrls?': type(CalendarUrlSchema).array().describe("The person's calendar URLs."),
        'clientData?': type(ClientDataSchema).array().describe("The person's client data."),
        'coverPhotos?': type(CoverPhotoSchema)
          .array()
          .describe("Output only. The person's cover photos."),
        'emailAddresses?': type(EmailAddressSchema)
          .array()
          .describe(
            "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
          ),
        'etag?': type('string').describe(
          'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
        ),
        'events?': type(EventSchema).array().describe("The person's events."),
        'externalIds?': type(ExternalIdSchema).array().describe("The person's external IDs."),
        'fileAses?': type(FileAsSchema).array().describe("The person's file-ases."),
        'genders?': type(GenderSchema)
          .array()
          .describe("The person's genders. This field is a singleton for contact sources."),
        'imClients?': type(ImClientSchema)
          .array()
          .describe("The person's instant messaging clients."),
        'interests?': type(InterestSchema).array().describe("The person's interests."),
        'locales?': type(LocaleSchema).array().describe("The person's locale preferences."),
        'locations?': type(LocationSchema).array().describe("The person's locations."),
        'memberships?': type(MembershipSchema).array().describe("The person's group memberships."),
        'metadata?': PersonMetadataSchema,
        'miscKeywords?': type(MiscKeywordSchema)
          .array()
          .describe("The person's miscellaneous keywords."),
        'names?': type(NameSchema)
          .array()
          .describe("The person's names. This field is a singleton for contact sources."),
        'nicknames?': type(NicknameSchema).array().describe("The person's nicknames."),
        'occupations?': type(OccupationSchema).array().describe("The person's occupations."),
        'organizations?': type(OrganizationSchema)
          .array()
          .describe("The person's past or current organizations."),
        'phoneNumbers?': type(PhoneNumberSchema)
          .array()
          .describe(
            "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
          ),
        'photos?': type(PhotoSchema).array().describe("Output only. The person's photos."),
        'relations?': type(RelationSchema).array().describe("The person's relations."),
        'relationshipInterests?': type(RelationshipInterestSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
          ),
        'relationshipStatuses?': type(RelationshipStatusSchema)
          .array()
          .describe(
            "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
          ),
        'residences?': type(ResidenceSchema)
          .array()
          .describe(
            "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
          ),
        'sipAddresses?': type(SipAddressSchema).array().describe("The person's SIP addresses."),
        'skills?': type(SkillSchema).array().describe("The person's skills."),
        'taglines?': type(TaglineSchema)
          .array()
          .describe("Output only. **DEPRECATED**: No data will be returned The person's taglines."),
        'urls?': type(UrlSchema).array().describe("The person's associated URLs."),
        'userDefined?': type(UserDefinedSchema).array().describe("The person's user defined data."),
      }),
    )
    .output(PersonSchema),
  patchV1ResourceNameUpdateContactPhoto: oc
    .route({
      method: 'PATCH',
      path: '/v1/{resourceName}:updateContactPhoto',
      tags: ['people'],
      description:
        "Update a contact's photo. Mutate requests for the same user should be sent sequentially to avoid increased latency and failures.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        resourceName: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'personFields?': type('string').describe(
          'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to empty if not set, which will skip the post mutate get. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
        ),
        'photoBytes?': type('string').describe('Required. Raw photo bytes'),
        'sources?': type(
          "'READ_SOURCE_TYPE_UNSPECIFIED' | 'READ_SOURCE_TYPE_PROFILE' | 'READ_SOURCE_TYPE_CONTACT' | 'READ_SOURCE_TYPE_DOMAIN_CONTACT'",
        )
          .array()
          .describe(
            'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          ),
      }),
    )
    .output(UpdateContactPhotoResponseSchema),
}
