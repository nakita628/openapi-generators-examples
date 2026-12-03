import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessModeSchema,
  EmptyResponseSchema,
  ShareCollectionResponseSchema,
  ShareResponseSchema,
} from '../components'

export const getShares = os
  .route({
    method: 'GET',
    path: '/shares',
    tags: ['Shares'],
    summary: 'Get a list of shares',
    description:
      "Get a list of shares that you would have access to view through the web interface. You can limit which results are returned by specifying specific types of shares you wish to view, finding things shared with a specific email address, as well as finding shares for specific folder names.\n\n\n**Notes:**\n\n- Authenticated user requires [share permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- To get share objects with type send, authenticated user's role must be admin or master.",
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'scope?': type("'all' | 'active' | 'currentUser'"),
      'sort?': type("'created' | '-created'"),
      'type?': type("'receive' | 'shared_folder' | 'send'"),
      'include?': type('string'),
      'name?': type('string'),
      'recipient?': type('string'),
      'message?': type('string'),
      'username?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(ShareCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShares = os
  .route({
    method: 'POST',
    path: '/shares',
    tags: ['Shares'],
    summary: 'Creates a share',
    description:
      "Creates a new share object for the given path in your account. We support three types of shares:\n\n  - A **shared folder** allows you to let outside parties access a folder in your account (including any files and nested subfolders) using just a link. Shared folders can be restricted; e.g. with an expiration date, password, download-only, etc. Shared folders are 'live'; if someone makes a change to a file in your shared folder, it will be immediately reflected in your account, and vice-versa.\n  - A file **send** lets you send one or more files via an easy download link. File sends are different than shared folders because file sends are 'point in time' -- the recipient will get the files as you sent them. If you later make a change to the source file, it will not be updated for the recipient.\n  - A **receive** folder lets you receive files into your account. You can either send users a link, or optionally [embed a customized form](/docs/account/05-file-sharing/05-upload-widget) on your website.\n  \n**How to send files from your computer using the API**:\n\nIn order to use the API to send files which are not already stored in your account, you'll need to follow a three-step process:\n\n1. Use the [POST /shares](#operation/addShare) endpoint to set up your send, including password, recipients, expiration, etc. You must include **upload** among the permissions in the `accessMode` and set the `sendingLocalFiles` parameter to **true**. The response that is returned will include a \"meta\" attribute, which contains an **accessToken** attribute. This new access token is valid only for the send.\n2. Use the [POST /resources/upload](#operation/uploadFile) endpoint to upload your files to the send you've created. The \"/\" path represents the root of the share, not your home directory. **You must send the access token that you received from the first step in the `ev-access-token` header**\n3. Use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to indicate that you have finished uploading files to your send. This will trigger the system to remove the **upload** permission from the share and send any invitation emails you set up in the first step of the process. **You must send YOUR access token in the `ev-access-token` header, not the temporary access token**\n\n**Setting the Share Permissions**\n\nOnly 5 different combinations of permissions are valid for the `accessMode` object:\n\n- **Upload Only**: This allows share visitors to upload to a share but do nothing else to the contained files. To use this mode, set `upload` to **true** and all other permissions to **false**\n- **Download Only**: This allows share visitors to download files from a share but do nothing else to the contained files. To use this mode, set `download` to **true** and all other permissions to **false**\n- **Upload and Download**: This allows share visitors to upload new files to the share or download files within the share, but not make any other changes to the share contents. To use this mode, set `upload` and `download` to **true** and set both `modify` and `delete` to **false**\n- **All but Delete**: This allows share visitors to make any changes to the contents of a share except deleting files. To use this mode, set `upload`, `download`, and `modify` to **true** and set `delete` to **false**\n- **Full Access**: This allows share visitors to make any changes to the contents of a share. To use this mode, set all 4 permissions `upload`, `download`, `modify`, and `delete` to **true**\n\nAny other combination of permissions provided as the `accessMode` will be rejected as a bad request.\n\n**Notes:**\n\nAuthenticated user requires [share permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).",
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'accessMode?': AccessModeSchema,
      'embed?': type('boolean').describe('Whether this share can be embedded within a web page.'),
      'expiration?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
      ),
      'fileDropCreateFolders?': type('boolean').describe(
        'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
      ),
      'hasNotification?': type('boolean').describe('Whether delivery receipts should be sent.'),
      'isPublic?': type('boolean').describe(
        'Whether someone can visit the share without following a personalized recipient link.',
      ),
      'messageBody?': type('string').describe(
        'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
      ),
      'messageSubject?': type('string').describe(
        'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
      ),
      name: type('string').describe(
        'A name for the share. This will be visible on the page that recipients visit. ',
      ),
      'notificationEmails?': type('string.email[]').describe(
        'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
      ),
      'password?': type('string').describe(
        'Set a password for recipients to access the share. All recipients will use the same password.',
      ),
      'recipients?': type(
        type({
          'email?': type('string.email').describe(
            'Email address of person you are inviting to the share',
          ),
          'type?': type('string').describe(
            'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
          ),
        }),
      )
        .array()
        .describe(
          'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
        ),
      'requireEmail?': type('boolean').describe(
        'True if recipients must provide their email to view the share.',
      ),
      'resources?': type('string[]').describe(
        'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
      ),
      'sendingLocalFiles?': type('boolean').describe(
        'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
      ),
      type: type("'shared_folder' | 'receive' | 'send'").describe(
        'The type of share to create. See above for a description of each.',
      ),
    }),
  )
  .output(ShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharesCompleteSendId = os
  .route({
    method: 'POST',
    path: '/shares/complete-send/{id}',
    tags: ['Shares'],
    summary: 'Complete send files',
    description:
      'After uploading the file(s) to be sent, this method will trigger invitation emails and finish the send files setup. If you are not sending files from your own computer in a send, you will not need this step.\n  \n**How to send files from your computer using the API**:\n\nIn order to use the API to send files which are not already stored in your account, you\'ll need to follow a three-step process:\n\n1. Use the [POST /shares](#operation/addShare) endpoint to set up your send, including password, recipients, expiration, etc. You must include **upload** among the permissions in the `accessMode` and set the `sendingLocalFiles` paramter to **true**. The response that is returned will include a "meta" attribute, which contains an **accessToken** attribute. This new access token is valid only for the send.\n2. Use the [POST /resources/upload](#operation/uploadFile) endpoint to upload your files to the send you\'ve created. The "/" path represents the root of the share, not your home directory. **You must send the access token that you received from the first step in the `ev-access-token` header**\n3. Use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to indicate that you have finished uploading files to your send. This will trigger the system to remove the **upload** permission from the share and send any invitation emails you set up in the first step of the process. **You must send YOUR access token in the `ev-access-token` header, not the temporary access token**\n',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharesId = os
  .route({
    method: 'GET',
    path: '/shares/{id}',
    tags: ['Shares'],
    summary: 'Get a share',
    description:
      "Get the details for a specific share entry. You can use the `include` parameter to also get the details of related records, such as the owning user or the resources involved in the share.\n\n**Notes:**\n\n- Authenticated user requires [share permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- To get share objects with type send, authenticated user's role must be admin or master.",
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include?': type('string'),
    }),
  )
  .output(ShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharesId = os
  .route({
    method: 'DELETE',
    path: '/shares/{id}',
    tags: ['Shares'],
    summary: 'Deactivate a share',
    description:
      "Deactivate a share. Deactivating a share does not remove the underlying files for **shared_folder** and **receive** share types; it merely removes the access URL. Deleting a **send** share type does remove the associated files, as files that have been sent are only associated with the share, and aren't stored anywhere else in the account.\n\n**Notes:**\n\n- You must have [sharing permissons](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.\n- You must have [admin-level access](/docs/account/04-users/01-admin-users), or you must be the owner of the specified share you wish to delete.",
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharesId = os
  .route({
    method: 'PATCH',
    path: '/shares/{id}',
    tags: ['Shares'],
    summary: 'Update a share',
    description:
      'Change the settings on an active share. Any changes made will affect all users that have access to the share. \n\nWhen updating invitees, pass the `recipients` body paramater with the full list of people who should be included on the share. If you resend the list without an existing recipient, they will be removed from the share.\n\n**Setting the Share Permissions**\n\nOnly 5 different combinations of permissions are valid for the `accessMode` object:\n\n- **Upload Only**: This allows share visitors to upload to a share but do nothing else to the contained files. To use this mode, set `upload` to **true** and all other permissions to **false**\n- **Download Only**: This allows share visitors to download files from a share but do nothing else to the contained files. To use this mode, set `download` to **true** and all other permissions to **false**\n- **Upload and Download**: This allows share visitors to upload new files to the share or download files within the share, but not make any other changes to the share contents. To use this mode, set `upload` and `download` to **true** and set both `modify` and `delete` to **false**\n- **All but Delete**: This allows share visitors to make any changes to the contents of a share except deleting files. To use this mode, set `upload`, `download`, and `modify` to **true** and set `delete` to **false**\n- **Full Access**: This allows share visitors to make any changes to the contents of a share. To use this mode, set all 4 permissions `upload`, `download`, `modify`, and `delete` to **true**\n\nAny other combination of permissions provided as the `accessMode` will be rejected as a bad request.\n\n**Notes:**\n\n  - Authenticated user should be the owner of the specified share.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'accessMode?': AccessModeSchema,
      'embed?': type('boolean').describe('Whether the share can be embedded in another web page.'),
      'expiration?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('New expiration date and time for the share'),
      'fileDropCreateFolders?': type('boolean').describe(
        'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
      ),
      'hasNotification?': type('boolean').describe(
        'Whether delivery receipts should be sent for this share.',
      ),
      'isPublic?': type('boolean').describe(
        'Whether people can visit the share without following a link from an invitation email',
      ),
      'messageBody?': type('string').describe(
        'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
      ),
      'messageSubject?': type('string').describe(
        'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
      ),
      'name?': type('string').describe('Name of the share.'),
      'notificationEmails?': type('string.email[]').describe(
        'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
      ),
      'password?': type('string').describe(
        'New password for the share. To leave the password unchanged, do not send this parameter.',
      ),
      'recipients?': type(
        type({
          'email?': type('string.email').describe(
            'Email address of person you are inviting to the share',
          ),
          'type?': type('string').describe(
            'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
          ),
        }),
      )
        .array()
        .describe(
          'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
        ),
      'requireEmail?': type('boolean').describe(
        'Whether visitors to the share will be required to enter their email in order to access the share.',
      ),
      'resources?': type('string[]').describe(
        'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
      ),
      'status?': type('number.integer').describe(
        'New status for the share. You can set an active share to inactive by setting the status to **0**',
      ),
    }),
  )
  .output(ShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
