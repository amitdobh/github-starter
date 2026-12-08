function formatGreeting(name, role = "Contributor") {
  const cleanName = name.trim();
  if (!cleanName) {
    return "Hello, GitHub!";
  }
  return `Hello, ${cleanName} (${role})!`;
}

console.log(formatGreeting("Alex", "Developer"));