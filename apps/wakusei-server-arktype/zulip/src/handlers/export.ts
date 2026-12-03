import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmailAddressVisibilitySchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  RealmExportSchema,
} from '../components'

export const deleteExportRealmExportId = os
  .route({
    method: 'DELETE',
    path: '/export/realm/{export_id}',
    tags: ['server_and_organizations'],
    summary: 'Delete a data export',
    description:
      "Delete a completed public or standard [data export][export-data]\nof the organization.\n\nData exports that happened on a previous server (i.e., an export\nwith `\"export_from_prior_server\": true` in the\n[`GET /export/realm`](/api/get-realm-exports#response) response)\ncannot be deleted using this endpoint, since their tarball is no\nlonger stored on this server; attempting to do so fails with\nthe same error as for an export that has already been deleted.\n\nThis endpoint's success response does not describe the resulting\nstate of the organization's data exports. Clients should rely\non the [`realm_export` event](/api/get-events#realm_export),\nwhich every organization administrator receives whenever a\ndata export's state changes, for the current state of an\norganization's data exports.\n\n**Changes**: Prior to Zulip 13.0 (feature level 506), data\nexports without a tarball stored on this server had no\ndedicated status, so attempting to delete one resulted in an\nunexpected error. Starting at that feature level, such a\ndelete attempt instead fails cleanly, as described above. This\nchange was also backported to the Zulip 12.x series, at\nfeature level 499.\n\nNew in Zulip 2.1.\n\n[export-data]: /help/export-your-organization#export-data-in-an-importable-format\n",
    successDescription: 'Success.',
  })
  .input(
    type({
      export_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportRealm = os
  .route({
    method: 'GET',
    path: '/export/realm',
    tags: ['server_and_organizations'],
    summary: 'Get all data exports',
    description:
      'Fetch all the public and standard [data exports][export-data]\nof the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 304), only\npublic data exports could be fetched using this endpoint.\n\nNew in Zulip 2.1.\n\n[export-data]: /help/export-your-organization#export-data-in-an-importable-format\n',
    successDescription: 'Success.',
  })
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'exports?': type(RealmExportSchema)
          .array()
          .describe(
            'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n',
          ),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportRealm = os
  .route({
    method: 'POST',
    path: '/export/realm',
    tags: ['server_and_organizations'],
    summary: 'Create a data export',
    description:
      "!!! warn \"\"\n\n    **Note**: If you're the administrator of a self-hosted installation,\n    you may be looking for the documentation on [server data export and\n    import][data-export] or [server backups][backups].\n\nCreate a public or a standard [data export][export-data] of the\norganization.\n\nThis endpoint only queues the data export; it does not wait for\nthe export to complete, which depending on the size of the\norganization can take anywhere from seconds to an hour.\nTherefore, this endpoint's success response does not describe\nthe outcome of the export.\n\nTo find out the outcome of the export, clients should rely on the\n[`realm_export` event](/api/get-events#realm_export), which is\nwhich is sent to every organization administrator immediately\nwhen the export is requested, and again once it completes or\nfails. Additionally, when the export succeeds, the user who\nrequested it will receive a direct message from the Notification\nBot with a link to the organization's data exports panel, where\nthe export can be downloaded.\n\n**Changes**: Prior to Zulip 10.0 (feature level 304), only public\ndata exports could be created using this endpoint.\n\nNew in Zulip 2.1.\n\n[export-data]: /help/export-your-organization#export-data-in-an-importable-format\n[data-export]: https://zulip.readthedocs.io/en/stable/production/export-and-import.html#data-export\n[backups]: https://zulip.readthedocs.io/en/stable/production/export-and-import.html#backups\n",
    successDescription: 'Success',
  })
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'id?': type('number.integer').describe(
          'The ID of the data export created.\n\n**Changes**: New in Zulip 7.0 (feature level 182).\n',
        ),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportRealmConsents = os
  .route({
    method: 'GET',
    path: '/export/realm/consents',
    tags: ['server_and_organizations'],
    summary: 'Get data export consent state',
    description:
      'Fetches which users have [consented](/help/export-your-organization#configure-whether-administrators-can-export-your-private-data)\nfor their private data to be exported by organization administrators.\n\n**Changes**: Changes in Zulip 12.0 (feature level 430). Added an\ninteger field `email_address_visibility` to the objects in the\n`export_consents` array.\n\nNew in Zulip 10.0 (feature level 295).\n',
    successDescription: 'Success.',
  })
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'export_consents?': type(
          type({
            'user_id?': type('number.integer').describe('The user ID.\n'),
            'consented?': type('boolean').describe(
              'Whether the user has consented for their private data export.\n',
            ),
            'email_address_visibility?': EmailAddressVisibilitySchema,
            '+': 'reject',
          }),
        )
          .array()
          .describe(
            'An array of objects where each object contains a user ID, whether the\nuser has consented for their private data to be exported, and their\nemail visibility policy.\n',
          ),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
