Module.onRuntimeInitialized = () => {
  const simpleSum = Module.cwrap(
    'simple_sum', 
    'number', 
    ['number', 'number']
  );

  const concatenate = Module.cwrap(
    'concatenate', 
    'string', 
    ['string', 'string']
  );

  const a = document.getElementById('a-input');
  const b = document.getElementById('b-input');

  console.log(simpleSum(1, 2))
  console.log()

  const sumButton = document.getElementById('sum-button');
  const conButton = document.getElementById('concatanate-button');

  const result = document.getElementById('result');

  const handleSumButtonClick = () => {
    if (Number.isNaN(+a.value) || Number.isNaN(+b.value)) {
      console.error('только числа')
      return; 
    }
    result.textContent = simpleSum(a.value, b.value);
  }

  const handleConButtonClick = () => {
    // по идее вот это течёт
    result.textContent = concatenate(a.value, b.value);
  }

  sumButton.addEventListener('click', handleSumButtonClick);
  conButton.addEventListener('click', handleConButtonClick);
}
