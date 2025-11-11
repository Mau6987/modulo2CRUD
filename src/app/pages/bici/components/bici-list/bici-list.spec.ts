import { ComponentFixture, TestBed } from "@angular/core/testing";
import BiciList from "./bici-list";
import { BiciService } from "../../services/bici.service";
import { Router } from "@angular/router";
import { Bici } from "../../interfaces/bici.interface";
import { of } from "rxjs";

describe('BiciList Component', () => {
  let component: BiciList;
  let fixture: ComponentFixture<BiciList>;
  let biciService: jasmine.SpyObj<BiciService>;
  let router: jasmine.SpyObj<Router>;

  const mockBicis: Bici[] = [
    { id: 1, marca: "Trek", modelo: "Marlin 7", color: "Azul", detalles: "MTB 29'' con transmisión 1x10", material: "Aluminio" },
    { id: 2, marca: "Giant", modelo: "Talon 1", color: "Negro", detalles: "Hardtail con horquilla 100mm", material: "Aluminio" },
  ];

  beforeEach(async () => {
    const biciServiceSpy = jasmine.createSpyObj('BiciService', ['getBicis', 'deleteBici']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [BiciList],
      providers: [
        { provide: BiciService, useValue: biciServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    biciService = TestBed.inject(BiciService) as jasmine.SpyObj<BiciService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    biciService.getBicis.and.returnValue(of(mockBicis));

    fixture = TestBed.createComponent(BiciList);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load bicis on initialization', (done) => {
    fixture.detectChanges();
    component.bicis$.subscribe(bicis => {
      expect(bicis).toEqual(mockBicis);
      expect(bicis.length).toBe(2);
      expect(biciService.getBicis).toHaveBeenCalledTimes(1);
      done();
    });
  });

  it('should initialize isDeleting signal as null', () => {
    expect(component.isDeleting()).toBeNull();
  });

  it('should navigate to create bici page when onAddBici is called', () => {
    component.onAddBici();
    expect(router.navigate).toHaveBeenCalledWith(['/bicis/create-bici']);
  });

  it('should navigate to edit bici page with correct id when onEditBici is called', () => {
    const biciId = 5;
    component.onEditBici(biciId);
    expect(router.navigate).toHaveBeenCalledWith(['/bicis', biciId]);
  });

  it('should delete bici successfully when confirmed', (done) => {
    const biciIdToDelete = 1;
    const updatedBicis = mockBicis.filter(b => b.id !== biciIdToDelete);

    spyOn(window, 'confirm').and.returnValue(true);

    biciService.deleteBici.and.returnValue(of(void 0));
    biciService.getBicis.and.returnValue(of(updatedBicis));

    component.onDeleteBici(biciIdToDelete);

    expect(window.confirm).toHaveBeenCalledWith('¿Está seguro que desea eliminar esta bicicleta?');
    expect(biciService.deleteBici).toHaveBeenCalledWith(biciIdToDelete);
    expect(component.isDeleting()).toBeNull();

    component.bicis$.subscribe(b => {
      expect(b.length).toBe(1);
      expect(biciService.getBicis).toHaveBeenCalledTimes(2);
      done();
    });
  });

  it('should not delete bici when confirmation is cancelled', () => {
    const biciIdToDelete = 1;
    spyOn(window, 'confirm').and.returnValue(false);
    component.onDeleteBici(biciIdToDelete);
    expect(biciService.deleteBici).not.toHaveBeenCalled();
  });
});
