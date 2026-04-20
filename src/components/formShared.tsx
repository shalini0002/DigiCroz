import React from 'react'

export const formStyles = {
  wrapper: {
    minHeight: 'calc(100vh - 60px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem 1rem',
    background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.08) 0%, transparent 70%)',
  } as React.CSSProperties,

  card: {
    width: '100%',
    maxWidth: 460,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 20,
    padding: '2.5rem',
    boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
  } as React.CSSProperties,

  title: {
    fontFamily: 'Syne',
    fontSize: 28,
    fontWeight: 800,
    color: 'var(--text)',
    margin: '0 0 0.25rem',
    letterSpacing: '-0.5px',
  } as React.CSSProperties,

  subtitle: {
    fontSize: 14,
    color: 'var(--text-muted)',
    margin: '0 0 2rem',
  } as React.CSSProperties,

  fieldGroup: {
    marginBottom: '1.25rem',
  } as React.CSSProperties,

  label: {
    display: 'block',
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--text-muted)',
    marginBottom: '0.4rem',
    letterSpacing: '0.02em',
    textTransform: 'uppercase' as const,
  } as React.CSSProperties,

  input: {
    width: '100%',
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '0.65rem 0.9rem',
    color: 'var(--text)',
    fontSize: 15,
    outline: 'none',
    transition: 'border-color 0.15s',
    fontFamily: 'DM Sans',
  } as React.CSSProperties,

  inputError: {
    borderColor: 'var(--error)',
  } as React.CSSProperties,

  errorMsg: {
    fontSize: 12,
    color: 'var(--error)',
    marginTop: '0.3rem',
  } as React.CSSProperties,

  btn: {
    width: '100%',
    padding: '0.75rem',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'Syne',
    letterSpacing: '0.02em',
    transition: 'opacity 0.15s, transform 0.1s',
    marginTop: '0.5rem',
  } as React.CSSProperties,

  pwWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  } as React.CSSProperties,

  pwToggle: {
    position: 'absolute',
    right: 12,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    padding: 0,
  } as React.CSSProperties,
}

export const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Argentina','Australia','Austria','Bangladesh',
  'Belgium','Brazil','Canada','Chile','China','Colombia','Czech Republic','Denmark',
  'Egypt','Ethiopia','Finland','France','Germany','Ghana','Greece','Hungary',
  'India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Japan','Jordan',
  'Kenya','Kuwait','Malaysia','Mexico','Morocco','Netherlands','New Zealand',
  'Nigeria','Norway','Pakistan','Peru','Philippines','Poland','Portugal',
  'Romania','Russia','Saudi Arabia','Senegal','Singapore','South Africa',
  'South Korea','Spain','Sri Lanka','Sweden','Switzerland','Tanzania','Thailand',
  'Turkey','Uganda','Ukraine','United Arab Emirates','United Kingdom',
  'United States','Venezuela','Vietnam','Zambia','Zimbabwe',
]
