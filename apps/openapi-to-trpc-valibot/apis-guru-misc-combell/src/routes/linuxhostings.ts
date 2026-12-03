import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LinuxHostingDetailSchema,
  LinuxHostingSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshKeySchema,
} from '../components'

const t = initTRPC.create()

export const linuxhostingsRouter = t.router({
  getLinuxhostings: t.procedure
    .input(
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    )
    .output(v.array(LinuxHostingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainName: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('The Linux hosting domain name.')),
        domainName: v.string(),
      }),
    )
    .output(LinuxHostingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameFtpConfiguration: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable FTP.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsApcu: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')),
        domainName: v.string(),
        apcu_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The APcu size.'),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enables or disables APC.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNamePhpsettingsAvailableversions: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
      }),
    )
    .output(v.array(PhpVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsMemorylimit: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
        memory_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The php memory limit'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsVersion: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
        version: v.optional(v.pipe(v.string(), v.description('Php version'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
      }),
    )
    .output(v.array(ScheduledTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
        cron_expression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
            ),
          ),
        ),
        script_location: v.optional(
          v.pipe(v.string(), v.description('Absolute path from this linux hosting to execute.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
        domainName: v.string(),
        scheduledTaskId: v.string(),
      }),
    )
    .output(ScheduledTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
        domainName: v.string(),
        scheduledTaskId: v.string(),
        cron_expression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
            ),
          ),
        ),
        script_location: v.optional(
          v.pipe(v.string(), v.description('Absolute path from this linux hosting to execute.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
        domainName: v.string(),
        scheduledTaskId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSettingsGzipcompression: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')),
        domainName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSitesSiteNameHostheaders: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
        domainName: v.string(),
        siteName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSitesSiteNameHttp2Configuration: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        site_name: v.pipe(
          v.string(),
          v.description(
            'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
          ),
        ),
        domainName: v.string(),
        siteName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable HTTP/2.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSshConfiguration: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable SSH.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
      }),
    )
    .output(v.array(SshKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
        public_key: v.optional(v.pipe(v.string(), v.description('Public key'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSshKeysFingerprint: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        fingerprint: v.pipe(v.string(), v.description('Fingerprint of public key.')),
        domainName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameAutoredirect: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        hostname: v.pipe(v.string(), v.description('Specific hostname.')),
        domainName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        hostname: v.pipe(v.string(), v.description('Specific hostname.')),
        domainName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSubsites: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        domainName: v.string(),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSubsitesSiteName: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
        domainName: v.string(),
        siteName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
