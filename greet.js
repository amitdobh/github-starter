function formatGreeting(name, role = "Contributor") {
  const cleanName = name.trim();
  if (!cleanName) {
    return "Hello, GitHub!";
  }
  return `Hello, ${cleanName} (${role})!`;
}

console.log(formatGreeting("Alex", "Developer"));

function formatFarewell(name, role = "Contributor") {
  const cleanName = name.trim();
  if (!cleanName) {
    return "Goodbye, GitHub!";
  }
  return `Goodbye, ${cleanName} (${role})!`;
}

console.log(formatFarewell("Alex", "Developer"));