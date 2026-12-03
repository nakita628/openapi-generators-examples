import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSchema,
  TemplateSummarySchema,
} from '../components'

export const postTemplatesApply = os
  .route({
    method: 'POST',
    path: '/templates/apply',
    tags: ['Templates'],
    summary: 'Apply or dry-run a template',
    description:
      "Applies a template to\ncreate or update a [stack](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/) of InfluxDB\n[resources](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/export/all/#resources).\nThe response contains the diff of changes and the stack ID.\n\nUse this endpoint to install an InfluxDB template to an organization.\nProvide template URLs or template objects in your request.\nTo customize which template resources are installed, use the `actions`\nparameter.\n\nBy default, when you apply a template, InfluxDB installs the template to\ncreate and update stack resources and then generates a diff of the changes.\nIf you pass `dryRun: true` in the request body, InfluxDB validates the\ntemplate and generates the resource diff, but doesn’t make any\nchanges to your instance.\n\n#### Custom values for templates\n\n- Some templates may contain [environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/create/#include-user-definable-resource-names) for custom metadata.\n  To provide custom values for environment references, pass the _`envRefs`_\n  property in the request body.\n  For more information and examples, see how to\n  [define environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#define-environment-references).\n\n- Some templates may contain queries that use\n  [secrets](https://docs.influxdata.com/influxdb/latest/security/secrets/).\n  To provide custom secret values, pass the _`secrets`_ property\n  in the request body.\n  Don't expose secret values in templates.\n  For more information, see [how to pass secrets when installing a template](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#pass-secrets-when-installing-a-template).\n\n#### Required permissions\n\n- `write` permissions for resource types in the template.\n\n#### Rate limits (with InfluxDB Cloud)\n\n- Adjustable service quotas apply.\n  For more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Use templates](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/)\n- [Stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/)\n",
    successDescription:
      "Success.\nThe template dry run succeeded.\nThe response body contains a resource diff of changes that the\ntemplate would have made if installed.\nNo resources were created or updated.\nThe diff and summary won't contain IDs for resources\nthat didn't exist at the time of the dry run.\n",
  })
  .input(TemplateApplySchema)
  .output(TemplateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesExport = os
  .route({
    method: 'POST',
    path: '/templates/export',
    tags: ['Templates'],
    summary: 'Export a new template',
    successDescription:
      'The template was created successfully. Returns the newly created template.',
  })
  .input(v.union([TemplateExportByIDSchema, TemplateExportByNameSchema]))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
