import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				/* Amazon Brand Colors */
				'amazon-dark': 'hsl(var(--amazon-dark))',
				'amazon-dark-hover': 'hsl(var(--amazon-dark-hover))',
				'amazon-orange': 'hsl(var(--amazon-orange))',
				'amazon-orange-hover': 'hsl(var(--amazon-orange-hover))',
				'amazon-light-blue': 'hsl(var(--amazon-light-blue))',
				
				/* Layout */
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				
				/* Navigation */
				'nav-background': 'hsl(var(--nav-background))',
				'nav-foreground': 'hsl(var(--nav-foreground))',
				'nav-accent': 'hsl(var(--nav-accent))',
				'nav-accent-foreground': 'hsl(var(--nav-accent-foreground))',
				
				/* Cards */
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
					shadow: 'hsl(var(--card-shadow))'
				},
				
				/* Form Elements */
				input: {
					DEFAULT: 'hsl(var(--input))',
					foreground: 'hsl(var(--input-foreground))',
					border: 'hsl(var(--input-border))',
					focus: 'hsl(var(--input-focus))'
				},
				
				/* Interactive Elements */
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					hover: 'hsl(var(--primary-hover))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
					hover: 'hsl(var(--secondary-hover))'
				},
				
				/* Status Colors */
				success: {
					DEFAULT: 'hsl(var(--success))',
					foreground: 'hsl(var(--success-foreground))'
				},
				warning: {
					DEFAULT: 'hsl(var(--warning))',
					foreground: 'hsl(var(--warning-foreground))'
				},
				error: {
					DEFAULT: 'hsl(var(--error))',
					foreground: 'hsl(var(--error-foreground))'
				},
				
				/* Borders */
				border: {
					DEFAULT: 'hsl(var(--border))',
					light: 'hsl(var(--border-light))'
				},
				
				/* Text Variations */
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					light: 'hsl(var(--muted-light))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
