import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupFields: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        syncToken: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contactGroup: v.optional(ContactGroupSchema),
        readGroupFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * metadata * name',
            ),
          ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupFields: v.optional(v.string()),
        maxMembers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resourceNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
        requestSyncToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        ),
        syncToken: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        query: v.optional(v.string()),
        readMask: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contacts: v.optional(
          v.pipe(
            v.array(ContactToCreateSchema),
            v.description(
              'Required. The contact to create. Allows up to 200 contacts in a single request.',
            ),
          ),
        ),
        readMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields on each person are returned in the response. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return in the post mutate read. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Required. The resource names of the contact to delete. It's repeatable. Allows up to 500 resource names in a single request.",
            ),
          ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        personFields: v.optional(v.string()),
        'requestMask.includeField': v.optional(v.string()),
        resourceNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contacts: v.optional(
          v.pipe(
            v.record(v.string(), PersonSchema),
            v.description(
              'Required. A map of resource names to the person data to be updated. Allows up to 200 contacts in a single request.',
            ),
          ),
        ),
        readMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields on each person are returned. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields on the person are updated. Multiple fields can be specified by separating them with commas. All specified fields will be replaced, or cleared if left empty for each person. Valid values are: * addresses * biographies * birthdays * calendarUrls * clientData * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * relations * sipAddresses * urls * userDefined',
            ),
          ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        personFields: v.optional(v.string()),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        ),
        addresses: v.optional(
          v.pipe(v.array(AddressSchema), v.description("The person's street addresses.")),
        ),
        ageRange: v.optional(
          v.pipe(
            v.picklist([
              'AGE_RANGE_UNSPECIFIED',
              'LESS_THAN_EIGHTEEN',
              'EIGHTEEN_TO_TWENTY',
              'TWENTY_ONE_OR_OLDER',
            ]),
            v.description(
              "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        ageRanges: v.optional(
          v.pipe(
            v.array(AgeRangeTypeSchema),
            v.description("Output only. The person's age ranges."),
            v.metadata({ readOnly: true }),
          ),
        ),
        biographies: v.optional(
          v.pipe(
            v.array(BiographySchema),
            v.description(
              "The person's biographies. This field is a singleton for contact sources.",
            ),
          ),
        ),
        birthdays: v.optional(
          v.pipe(
            v.array(BirthdaySchema),
            v.description("The person's birthdays. This field is a singleton for contact sources."),
          ),
        ),
        braggingRights: v.optional(
          v.pipe(
            v.array(BraggingRightsSchema),
            v.description("**DEPRECATED**: No data will be returned The person's bragging rights."),
            v.metadata({ deprecated: true }),
          ),
        ),
        calendarUrls: v.optional(
          v.pipe(v.array(CalendarUrlSchema), v.description("The person's calendar URLs.")),
        ),
        clientData: v.optional(
          v.pipe(v.array(ClientDataSchema), v.description("The person's client data.")),
        ),
        coverPhotos: v.optional(
          v.pipe(
            v.array(CoverPhotoSchema),
            v.description("Output only. The person's cover photos."),
            v.metadata({ readOnly: true }),
          ),
        ),
        emailAddresses: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
            ),
          ),
        ),
        events: v.optional(v.pipe(v.array(EventSchema), v.description("The person's events."))),
        externalIds: v.optional(
          v.pipe(v.array(ExternalIdSchema), v.description("The person's external IDs.")),
        ),
        fileAses: v.optional(
          v.pipe(v.array(FileAsSchema), v.description("The person's file-ases.")),
        ),
        genders: v.optional(
          v.pipe(
            v.array(GenderSchema),
            v.description("The person's genders. This field is a singleton for contact sources."),
          ),
        ),
        imClients: v.optional(
          v.pipe(v.array(ImClientSchema), v.description("The person's instant messaging clients.")),
        ),
        interests: v.optional(
          v.pipe(v.array(InterestSchema), v.description("The person's interests.")),
        ),
        locales: v.optional(
          v.pipe(v.array(LocaleSchema), v.description("The person's locale preferences.")),
        ),
        locations: v.optional(
          v.pipe(v.array(LocationSchema), v.description("The person's locations.")),
        ),
        memberships: v.optional(
          v.pipe(v.array(MembershipSchema), v.description("The person's group memberships.")),
        ),
        metadata: v.optional(PersonMetadataSchema),
        miscKeywords: v.optional(
          v.pipe(v.array(MiscKeywordSchema), v.description("The person's miscellaneous keywords.")),
        ),
        names: v.optional(
          v.pipe(
            v.array(NameSchema),
            v.description("The person's names. This field is a singleton for contact sources."),
          ),
        ),
        nicknames: v.optional(
          v.pipe(v.array(NicknameSchema), v.description("The person's nicknames.")),
        ),
        occupations: v.optional(
          v.pipe(v.array(OccupationSchema), v.description("The person's occupations.")),
        ),
        organizations: v.optional(
          v.pipe(
            v.array(OrganizationSchema),
            v.description("The person's past or current organizations."),
          ),
        ),
        phoneNumbers: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
            ),
          ),
        ),
        photos: v.optional(
          v.pipe(
            v.array(PhotoSchema),
            v.description("Output only. The person's photos."),
            v.metadata({ readOnly: true }),
          ),
        ),
        relations: v.optional(
          v.pipe(v.array(RelationSchema), v.description("The person's relations.")),
        ),
        relationshipInterests: v.optional(
          v.pipe(
            v.array(RelationshipInterestSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        relationshipStatuses: v.optional(
          v.pipe(
            v.array(RelationshipStatusSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        residences: v.optional(
          v.pipe(
            v.array(ResidenceSchema),
            v.description(
              "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        resourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name for the person, assigned by the server. An ASCII string in the form of `people/{person_id}`.',
            ),
          ),
        ),
        sipAddresses: v.optional(
          v.pipe(v.array(SipAddressSchema), v.description("The person's SIP addresses.")),
        ),
        skills: v.optional(v.pipe(v.array(SkillSchema), v.description("The person's skills."))),
        taglines: v.optional(
          v.pipe(
            v.array(TaglineSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        urls: v.optional(
          v.pipe(v.array(UrlSchema), v.description("The person's associated URLs.")),
        ),
        userDefined: v.optional(
          v.pipe(v.array(UserDefinedSchema), v.description("The person's user defined data.")),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        mergeSources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
              ]),
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
        requestSyncToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
              ]),
            ),
          ),
        ),
        syncToken: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        query: v.optional(v.string()),
        readMask: v.optional(v.string()),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        mergeSources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
              ]),
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
        readMask: v.optional(v.string()),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
              ]),
            ),
          ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        personFields: v.optional(v.string()),
        'requestMask.includeField': v.optional(v.string()),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contactGroup: v.optional(ContactGroupSchema),
        readGroupFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * memberCount * metadata * name',
            ),
          ),
        ),
        updateGroupFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the group are updated. Multiple fields can be specified by separating them with commas. Defaults to `name` if not set or set to empty. Updated fields are replaced. Valid values are: * clientData * name',
            ),
          ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        deleteContacts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        personFields: v.optional(v.string()),
        'requestMask.includeField': v.optional(v.string()),
        requestSyncToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sortOrder: v.optional(
          v.picklist([
            'LAST_MODIFIED_ASCENDING',
            'LAST_MODIFIED_DESCENDING',
            'FIRST_NAME_ASCENDING',
            'LAST_NAME_ASCENDING',
          ]),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        ),
        syncToken: v.optional(v.string()),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceNamesToAdd: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. The resource names of the contact people to add in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
            ),
          ),
        ),
        resourceNamesToRemove: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. The resource names of the contact people to remove in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
            ),
          ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        copyMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields are copied into the new contact. Valid values are: * emailAddresses * names * phoneNumbers',
            ),
          ),
        ),
        readMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to the copy mask with metadata and membership fields if not set. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        personFields: v.optional(v.string()),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        personFields: v.optional(v.string()),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        ),
        updatePersonFields: v.optional(v.string()),
        addresses: v.optional(
          v.pipe(v.array(AddressSchema), v.description("The person's street addresses.")),
        ),
        ageRange: v.optional(
          v.pipe(
            v.picklist([
              'AGE_RANGE_UNSPECIFIED',
              'LESS_THAN_EIGHTEEN',
              'EIGHTEEN_TO_TWENTY',
              'TWENTY_ONE_OR_OLDER',
            ]),
            v.description(
              "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        ageRanges: v.optional(
          v.pipe(
            v.array(AgeRangeTypeSchema),
            v.description("Output only. The person's age ranges."),
            v.metadata({ readOnly: true }),
          ),
        ),
        biographies: v.optional(
          v.pipe(
            v.array(BiographySchema),
            v.description(
              "The person's biographies. This field is a singleton for contact sources.",
            ),
          ),
        ),
        birthdays: v.optional(
          v.pipe(
            v.array(BirthdaySchema),
            v.description("The person's birthdays. This field is a singleton for contact sources."),
          ),
        ),
        braggingRights: v.optional(
          v.pipe(
            v.array(BraggingRightsSchema),
            v.description("**DEPRECATED**: No data will be returned The person's bragging rights."),
            v.metadata({ deprecated: true }),
          ),
        ),
        calendarUrls: v.optional(
          v.pipe(v.array(CalendarUrlSchema), v.description("The person's calendar URLs.")),
        ),
        clientData: v.optional(
          v.pipe(v.array(ClientDataSchema), v.description("The person's client data.")),
        ),
        coverPhotos: v.optional(
          v.pipe(
            v.array(CoverPhotoSchema),
            v.description("Output only. The person's cover photos."),
            v.metadata({ readOnly: true }),
          ),
        ),
        emailAddresses: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
            ),
          ),
        ),
        events: v.optional(v.pipe(v.array(EventSchema), v.description("The person's events."))),
        externalIds: v.optional(
          v.pipe(v.array(ExternalIdSchema), v.description("The person's external IDs.")),
        ),
        fileAses: v.optional(
          v.pipe(v.array(FileAsSchema), v.description("The person's file-ases.")),
        ),
        genders: v.optional(
          v.pipe(
            v.array(GenderSchema),
            v.description("The person's genders. This field is a singleton for contact sources."),
          ),
        ),
        imClients: v.optional(
          v.pipe(v.array(ImClientSchema), v.description("The person's instant messaging clients.")),
        ),
        interests: v.optional(
          v.pipe(v.array(InterestSchema), v.description("The person's interests.")),
        ),
        locales: v.optional(
          v.pipe(v.array(LocaleSchema), v.description("The person's locale preferences.")),
        ),
        locations: v.optional(
          v.pipe(v.array(LocationSchema), v.description("The person's locations.")),
        ),
        memberships: v.optional(
          v.pipe(v.array(MembershipSchema), v.description("The person's group memberships.")),
        ),
        metadata: v.optional(PersonMetadataSchema),
        miscKeywords: v.optional(
          v.pipe(v.array(MiscKeywordSchema), v.description("The person's miscellaneous keywords.")),
        ),
        names: v.optional(
          v.pipe(
            v.array(NameSchema),
            v.description("The person's names. This field is a singleton for contact sources."),
          ),
        ),
        nicknames: v.optional(
          v.pipe(v.array(NicknameSchema), v.description("The person's nicknames.")),
        ),
        occupations: v.optional(
          v.pipe(v.array(OccupationSchema), v.description("The person's occupations.")),
        ),
        organizations: v.optional(
          v.pipe(
            v.array(OrganizationSchema),
            v.description("The person's past or current organizations."),
          ),
        ),
        phoneNumbers: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
            ),
          ),
        ),
        photos: v.optional(
          v.pipe(
            v.array(PhotoSchema),
            v.description("Output only. The person's photos."),
            v.metadata({ readOnly: true }),
          ),
        ),
        relations: v.optional(
          v.pipe(v.array(RelationSchema), v.description("The person's relations.")),
        ),
        relationshipInterests: v.optional(
          v.pipe(
            v.array(RelationshipInterestSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        relationshipStatuses: v.optional(
          v.pipe(
            v.array(RelationshipStatusSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        residences: v.optional(
          v.pipe(
            v.array(ResidenceSchema),
            v.description(
              "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        sipAddresses: v.optional(
          v.pipe(v.array(SipAddressSchema), v.description("The person's SIP addresses.")),
        ),
        skills: v.optional(v.pipe(v.array(SkillSchema), v.description("The person's skills."))),
        taglines: v.optional(
          v.pipe(
            v.array(TaglineSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        urls: v.optional(
          v.pipe(v.array(UrlSchema), v.description("The person's associated URLs.")),
        ),
        userDefined: v.optional(
          v.pipe(v.array(UserDefinedSchema), v.description("The person's user defined data.")),
        ),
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
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        personFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to empty if not set, which will skip the post mutate get. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
        ),
        photoBytes: v.optional(v.pipe(v.string(), v.description('Required. Raw photo bytes'))),
        sources: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateContactPhotoResponseSchema),
}
