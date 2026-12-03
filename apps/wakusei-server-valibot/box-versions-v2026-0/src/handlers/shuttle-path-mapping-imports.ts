import { os } from '@orpc/server'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

export const postShuttlePathMappingImports = os
  .route({
    method: 'POST',
    path: '/shuttle_path_mapping_imports',
    tags: ['Shuttle'],
    summary: 'Create shuttle path mapping import',
    description:
      "Accepts a spreadsheet of path mappings, already stored in Box, and replaces\nthe job's path mappings.\nA file that is not a mapping workbook, or that exceeds the size or row\nlimits (10 MiB Box download limit; 100,000 mapping rows), returns `400`\nsynchronously and leaves the job unchanged.\nAn accepted import always replaces every path mapping on the job. When all\nrows are valid the workbook is deployed in full. When any row is invalid\nthe job ends with no path mappings and `mapping_state` becomes\n`paths_import_rejected` until the next import or the next manual\npath-mapping change. Row problems are listed by\n`GET /shuttle_mapping_errors?job_id=…` with category `path_import`, messages\nof the form `Row N: …`, at most 500 entries plus one overflow entry.\nValidation and deployment are asynchronous after acceptance. Poll\n`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is\n`importing_paths`. Only one import may be in flight per job.",
    successStatus: 202,
    successDescription:
      'The import was accepted. Validation and deployment continue\nasynchronously. Poll `GET /shuttle_jobs/{shuttle_job_id}` until\n`mapping_state` is no longer `importing_paths`. A rejected import ends\nwith `mapping_state` `paths_import_rejected` and an empty path-mapping\nlist; a successful import moves on to a later mapping-preparation state\nsuch as `paths_ready` or `ready`.',
  })
  .input(ShuttlePathMappingImportCreateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
