import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Block } from './Block';

const hardwareItems = [
  {
    name: 'Arduino UNO',
    specs: [
      'AVR ATmega328P · Embedded C / AVR C',
      'I2C · Serial · 14 Digital I/O · 6 Analog',
      'Used for: Sensor data acquisition, ENS160 + AHT21 I2C, serial-to-dashboard pipeline',
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg',
    tags: ['Embedded'],
  },
  {
    name: 'ESP32 DevKitC',
    specs: [
      'Dual-core 240 MHz · Wi-Fi + Bluetooth',
      'GPIO / I2C / SPI / UART / ADC',
      'Used for: DHT11 IoT nodes, LLM gateway, ML weather classifier client',
    ],
    image: 'https://www.espressif.com/sites/all/themes/espressif/images/esp32-devkitc/esp32-devkitc-32e.png',
    tags: ['Wireless', 'IoT'],
  },
  {
    name: 'Raspberry Pi 5',
    specs: [
      'Cortex-A76 · 4-core · 40-pin GPIO',
      'Python · Flask · Gemini AI Agent',
      'Used for: RPi Agent HMI, GPIO programming via AI, edge inference',
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Raspberry_Pi_5.jpg',
    tags: ['Linux', 'AI'],
  },
];

export function HardwareSection() {
  return (
    <Block title="Hardware toolkit">
      <p className="font-body text-lg text-[#55555C] max-w-2xl mb-8">The physical layer I work with daily</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-10">
        {hardwareItems.map((item) => (
          <article key={item.name}>
            <div className="aspect-[4/3] bg-[#F4F2F2] overflow-hidden">
              <ImageWithFallback
                src={item.image}
                alt={`${item.name} hardware board used by Vedant Sutariya`}
                className="w-full h-full object-contain p-4 mix-blend-multiply"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="font-display font-bold text-lg text-[#141414] mt-4 pb-3 border-b-2 border-[#C8102E]">{item.name}</h3>
            <div className="mt-3 space-y-1.5">
              {item.specs.map((spec) => (
                <p key={spec} className="font-body text-[14px] leading-snug text-[#55555C]">{spec}</p>
              ))}
            </div>
            <p className="font-display text-sm font-semibold text-[#C8102E] mt-3">{item.tags.join(', ')}</p>
          </article>
        ))}
      </div>
    </Block>
  );
}
