import React from 'react';
import { Terminal, Activity, Link as LinkIcon, Server } from 'lucide-react';

const services = [
  {
    name: 'MCP Server — PhysAgent Node Registry',
    endpoint: 'vedantsutariya.com/mcp/physagent',
    protocol: 'SSE · Port 3000',
    status: 'ONLINE',
    statusColor: 'bg-white',
    statusText: 'text-white',
    icon: Server,
  },
  {
    name: 'Cloudflare Tunnel',
    endpoint: 'Permanent URL — stable across restarts',
    protocol: 'Replaces ngrok · free · no expiry',
    status: 'ROUTING',
    statusColor: 'bg-accent',
    statusText: 'text-accent',
    icon: LinkIcon,
  },
  {
    name: 'ESP32 MCP Node',
    endpoint: 'vedantsutariya.com/mcp/esp32',
    protocol: 'GPIO/I2C bridge via MCP',
    status: 'STANDBY',
    statusColor: 'bg-accent',
    statusText: 'text-accent',
    icon: Activity,
  },
];

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-24 bg-ink">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">

        <div className="mb-8 sm:mb-10 flex items-center">
          <div className="w-3 h-3 rounded-full bg-white animate-pulse mr-4" />
          <h2 className="font-heading uppercase text-xl sm:text-2xl md:text-3xl text-white">
            LIVE INFRASTRUCTURE
          </h2>
        </div>

        <p className="font-body text-ink-muted mb-6 sm:mb-8 text-sm sm:text-base">
          vedantsutariya.com — Services Running on Edge
        </p>

        <div className="bg-ink border border-accent rounded-lg shadow-[inset_0_0_30px_color-mix(in_srgb,var(--color-accent)_5%,transparent)] overflow-hidden">

          {/* Terminal Header */}
          <div className="bg-ink-raised px-4 py-3 flex items-center border-b border-ink-line">
            <Terminal className="w-4 h-4 text-ink-muted mr-2 flex-shrink-0" />
            <div className="font-label text-xs text-ink-muted">infra-monitor.sh</div>
          </div>

          {/* Service rows — fully responsive, no min-width */}
          <div>
            {services.map((service, idx) => (
              <div
                key={idx}
                className={`p-4 sm:p-6 ${idx !== services.length - 1 ? 'border-b border-ink-line' : ''} hover:bg-ink-raised/50 transition-colors`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                      <div className={`w-2.5 h-2.5 rounded-full ${service.statusColor}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-label text-sm text-white mb-1.5 flex items-center gap-2 flex-wrap">
                        <service.icon className="w-4 h-4 text-ink-muted flex-shrink-0" />
                        <span>{service.name}</span>
                      </div>
                      <div className="font-label text-xs text-accent mb-1 break-all">
                        {service.endpoint}
                      </div>
                      <div className="font-label text-xs text-ink-muted">
                        {service.protocol}
                      </div>
                    </div>
                  </div>

                  <div className="flex-shrink-0 ml-7 sm:ml-0">
                    <span className="font-label text-xs border border-ink-line bg-ink px-3 py-1 rounded text-white">
                      Status: <span className={service.statusText}>{service.status}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 sm:mt-6 text-center">
          <p className="font-body text-xs sm:text-sm text-ink-muted">
            Powered by Cloudflare Tunnel — permanent, free, zero restart issues.
          </p>
        </div>

      </div>
    </section>
  );
}
