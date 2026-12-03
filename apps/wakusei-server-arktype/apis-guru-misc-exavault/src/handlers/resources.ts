import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  PreviewFileResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCopyMoveSchema,
  ResourceResponseSchema,
} from '../components'

export const getResources = os
  .route({
    method: 'GET',
    path: '/resources',
    tags: ['Resources'],
    summary: 'Get Resource Properties',
    description:
      'Returns details for specified file/folder id or hash, including upload date, size and type. For the full list of returned properties, see the response syntax, below.\n\n**Notes:**\n- Authenticated user should have list permission.\n',
    successDescription: 'Successful Operation',
  })
  .input(type({ resource: type('string'), 'include?': type('string') }))
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResources = os
  .route({
    method: 'POST',
    path: '/resources',
    tags: ['Resources'],
    summary: 'Create a folder',
    description:
      'Create a new empty folder at the specified path. New files can be uploaded via the [/resources/upload](#operation/uploadFile) endpoint.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
    successStatus: 201,
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      'name?': type('string').describe(
        'Name of the folder to create. Required if **path** is not used',
      ),
      'parentResource?': type('string').describe(
        'Resource identifier where to create a folder. Required if **path** is not used',
      ),
      'path?': type('string').describe(
        "Fully-qualified path to the new folder including folder's name",
      ),
    }),
  )
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteResources = os
  .route({
    method: 'DELETE',
    path: '/resources',
    tags: ['Resources'],
    summary: 'Delete Resources',
    description:
      'Delete multiple file or folder resourcess. Deleting a folder resource will also delete any resources in that folder.\n\n**Notes:**\n- Authenticated user should have [delete permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- It is not possible to un-delete a deleted resource.\n',
    successDescription: 'Successful Operation',
  })
  .input(type({ resources: type('string[]').describe('Resource identifiers of items to delete.') }))
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourcesCompress = os
  .route({
    method: 'POST',
    path: '/resources/compress',
    tags: ['Resources'],
    summary: 'Compress resources',
    description:
      'Create a zip archive containing the files from given set of paths. Note that this can be a very slow operation if you have indicated many files should be included in the archive.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
    successStatus: 201,
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      'archiveName?': type('string').describe(
        'Name of the zip archive to create. If left blank, current date will be used.',
      ),
      'parentResource?': type('string').describe(
        'Resource identifier of the folder where zip archive should be created.',
      ),
      resources: type('string[]').describe(
        'Resource identifiers for file(s)/folder(s) to include in new zip file',
      ),
    }),
  )
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourcesCopy = os
  .route({
    method: 'POST',
    path: '/resources/copy',
    tags: ['Resources'],
    summary: 'Copy resources',
    description:
      'Copies a set of exisiting files/folders (provided by an array `resources`) to the requested `parentResource` in your account.\nIn the `resources` array, you may specify paths pointing files/folders throughout the account, but everything will be copied to the \nroot of the `parentResource`.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      parentResource: type('string').describe(
        'Resource identifier for folder where items will be copied to.',
      ),
      resources: type('string[]').describe(
        'Resource identifier(s) of items to be copied to a new location',
      ),
    }),
  )
  .output(ResourceCopyMoveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesDownload = os
  .route({
    method: 'GET',
    path: '/resources/download',
    tags: ['Resources'],
    summary: 'Download a file',
    description:
      'Downloads a file from the server. Whenever more than one file is being downloaded, the file are first zipped into  a single file before the download starts, and the resulting zip file is named to match the `downloadArchiveName` parameter.\n\n**NOTE**: Downloading many files at once  may result in a long delay before the API will return a response. You may need to override default timeout values in your API client, or download files individually.',
    successDescription: 'Content of the file',
  })
  .input(
    type({
      'resources[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'downloadArchiveName?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourcesExtract = os
  .route({
    method: 'POST',
    path: '/resources/extract',
    tags: ['Resources'],
    summary: 'Extract resources',
    description:
      'Extract the contents of a zip archive to a specified directory. Note that this can be a very slow operation.\n\n**Notes:**\n- You must have  [modify permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to do this.\n',
    successStatus: 201,
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      parentResource: type('string').describe(
        'Resource identifier for folder files should be extracted to.',
      ),
      resource: type('string').describe('Resource identifier of zip archive to be extracted.'),
    }),
  )
  .output(ResourceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesList = os
  .route({
    method: 'GET',
    path: '/resources/list',
    tags: ['Resources'],
    summary: 'Get a list of all resources',
    description:
      'Returns a list of files and folders in the account. Use the `resource` query parameter to indicate the folder you wish to search in (which can be /). \n\n**Searching for Files and Folders**\n\nUsing the `name` parameter triggers search mode, which will search the entire directory structure under the provided `resource` for files or folders with names matching the provided `name`. This supports wildcard matching such as:\n\n- \\*Report\\* would find any files or folders with "Report" in the name.\n- Data\\_202?-09-30.xlsx would match items such as "Data\\_2020-09-30.xlsx", "DATA\\_2021-09-30.xlsx", "data\\_2022-09-30.xlsx" etc.\n- sales\\* would find any files or folders starting with the word "Sales"\n- \\*.csv would locate any files ending in ".csv"\n- \\* matches everything within the directory tree starting at your given `resource`\n\nThe search is not case-sensitive. Searching for Clients\\* or clients\\* or CLIENTS\\*, etc. will provide identical results\n\nIf you are using the `name` parameter to run a search, the `type` parameter will be ignored by the server.',
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      resource: type('string'),
      'sort?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('string'),
      'name?': type('string'),
      'include?': type('string'),
    }),
  )
  .output(ResourceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesListId = os
  .route({
    method: 'GET',
    path: '/resources/list/{id}',
    tags: ['Resources'],
    summary: 'List contents of folder',
    description:
      "Returns a list of files/folders for the parent resource ID. \n\nYou can use this API call to get information about all files and folders at a specified path. By default, the API returns basic metadata on each file/folder. An optional `include` parameter forces the return of additional metadata. As with all API calls, the path should be the full path relative to the user's home directory (e.g. **/myfiles/some_folder**).\n\n**Notes:**\n- Authenticated user should have list permission.\n",
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('string'),
      'include?': type('string'),
    }),
  )
  .output(ResourceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourcesMove = os
  .route({
    method: 'POST',
    path: '/resources/move',
    tags: ['Resources'],
    summary: 'Move resources',
    description:
      'Moves a set of exisiting files/folders (provided by an array `resources`) to the requested `parentResource` in your account.\nIn the `resources` array, you may specify paths pointing files/folders throughout the account, but everything will be moved to the root of the `parentResource`.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      parentResource: type('string').describe(
        'Resource identifier of folder to move files/folders to.',
      ),
      resources: type('string[]').describe('Array containing file/folder paths to move.'),
    }),
  )
  .output(ResourceCopyMoveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesPreview = os
  .route({
    method: 'GET',
    path: '/resources/preview',
    tags: ['Resources'],
    summary: 'Preview a file',
    description:
      "Returns a resized image of the specified document for supported file types.\n\nImage data returned is encoded in base64 format and can be viewed using the `<img>` element. \n\n```<img src='data:image/jpeg;base64' + meta.image/>```\n\n**Notes:**\n- Supported files types are `'jpg'`, `'jpeg'`, `'gif'`, `'png'`, `'bmp'`, `'pdf'`, `'psd'`, `'doc'`\n",
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      resource: type('string'),
      size: type("'small' | 'medium' | 'large'"),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PreviewFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourcesUpload = os
  .route({
    method: 'POST',
    path: '/resources/upload',
    tags: ['Resources'],
    summary: 'Upload a file',
    description:
      'Uploads a file to a specified path, with optional support for resuming a partially uploaded existing file.\n',
    successStatus: 201,
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      path: type('string'),
      fileSize: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resume?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowOverwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesId = os
  .route({
    method: 'GET',
    path: '/resources/{id}',
    tags: ['Resources'],
    summary: 'Get resource metadata',
    description:
      'Returns metadata for specified file/folder path, including upload date, size and type. For the full list of returned properties, see the response syntax, below.\n\n**Notes:**\n- Authenticated user should have list permission.\n',
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include?': type('string'),
    }),
  )
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteResourcesId = os
  .route({
    method: 'DELETE',
    path: '/resources/{id}',
    tags: ['Resources'],
    summary: 'Delete a Resource',
    description:
      'Delete a single file or folder resource. Deleting a folder will also delete all of the contents.\n\n**Notes:**\n- Authenticated user should have [delete permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- There is no way to un-delete a deleted resource.\n',
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchResourcesId = os
  .route({
    method: 'PATCH',
    path: '/resources/{id}',
    tags: ['Resources'],
    summary: 'Rename a resource.',
    description:
      'Update the specified file or folder resource record\'s "name" parameter. The resource is identified by the numeric resource ID that is passed in as the last segment of the URI.\n',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': type('string').describe('The new name for the resource (file or folder).'),
    }),
  )
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
